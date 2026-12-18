import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

import { detect } from '../src/commands/detect.js'
import { checkStackCitations, doctor } from '../src/commands/doctor.js'
import { install } from '../src/commands/install.js'
import { spec, uncovered } from '../src/commands/spec.js'
import { matchesGlob } from '../src/exceptions.js'
import { AGENTS, variantStacks } from '../src/compile.js'
import { flatten, readSources, resolve } from '../src/emit.js'
import { readGraph } from '../src/graph.js'
import { readHeuristics } from '../src/heuristics.js'
import { packagedSkillDir } from '../src/paths.js'

/** Lines outside a code fence, which is where a leftover tag would be a defect. */
function prose(text: string): string[] {
	const out: string[] = []
	let fenced = false
	for (const line of text.split(/\r?\n/)) {
		if (/^\s*(```|~~~)/.test(line)) {
			fenced = !fenced
			continue
		}
		if (!fenced) {
			out.push(line)
		}
	}
	return out
}

test('the written skill has no lint findings', async () => {
	const graph = await readGraph()
	assert.deepEqual(graph.findings, [])
})

test('the flow runs init, spec, explore, build, review', async () => {
	const graph = await readGraph()
	const order = ['flow/init.md', 'flow/spec.md', 'flow/explore.md', 'flow/build.md', 'flow/review.md']
	assert.deepEqual(
		graph.index.flow.filter((file) => order.includes(file)),
		order,
	)
})

test('nine rules are always in scope, and none of them is below P1', async () => {
	const graph = await readGraph()
	assert.equal(graph.always.length, 9)
	for (const id of graph.always) {
		const rule = graph.rules.find((candidate) => candidate.id === id)
		assert.ok(rule, `${id} is defined`)
		assert.ok(['p0', 'p1'].includes(rule.severity), `${id} is ${rule.severity}`)
	}
})

test('every rule directory is read, and a rule id is owned by one file', async () => {
	const heuristics = await readHeuristics(packagedSkillDir)
	assert.ok(heuristics.some((heuristic) => heuristic.path.startsWith('platform/')))
	assert.ok(heuristics.some((heuristic) => heuristic.path.startsWith('heuristics/')))

	const seen = new Map<string, string>()
	for (const heuristic of heuristics) {
		for (const rule of heuristic.rules) {
			assert.equal(seen.get(rule.id), undefined, `${rule.id} is in ${seen.get(rule.id)} and ${heuristic.path}`)
			seen.set(rule.id, heuristic.path)
		}
	}
})

test('no variant ships a tag, for any agent or any stack', async () => {
	const sources = await readSources()
	const tag = /^(#{1,6}\s+)?<\/?(Rule|If|Ask|Option|Index|Check|Verify|Device)\b/

	for (const agent of AGENTS) {
		for (const stack of [undefined, ...variantStacks()]) {
			const files = resolve(sources, stack ? { agent, stack } : { agent })
			for (const [file, content] of files) {
				if (!file.endsWith('.md')) {
					continue
				}
				const left = prose(content.toString('utf8')).filter((line) => tag.test(line))
				assert.deepEqual(left, [], `${file} for ${agent}/${stack ?? 'generic'}`)
			}
		}
	}
})

test('every published SKILL.md has frontmatter a YAML parser accepts', async () => {
	// The values are plain scalars, where ": " opens a nested mapping and " #"
	// starts a comment, and a skill index skips the whole skill on either.
	const sources = await readSources()
	const copies = [undefined, ...variantStacks()].map((stack) => resolve(sources, stack ? { agent: 'other', stack } : { agent: 'other' }))
	for (const files of [...copies, flatten(copies[0]!)]) {
		const entry = files.get('SKILL.md')!.toString('utf8')
		const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(entry)?.[1] ?? ''
		for (const line of frontmatter.split(/\r?\n/)) {
			const value = /^[a-z-]+:\s(.*)$/.exec(line)?.[1]
			assert.ok(value !== undefined, `not a key and a value: ${line.slice(0, 60)}`)
			assert.doesNotMatch(value, /: |\s#|^[\s'"&*!|>%@`[{-]/, line.slice(0, 80))
		}
	}
})

test('a compiled rule heading carries its severity and its pass or fail grade', async () => {
	const files = resolve(await readSources(), { agent: 'other' })
	const accessibility = files.get('heuristics/accessibility.md')!.toString('utf8')
	assert.match(accessibility, /^## `a11y-name` .* \[P1, pass or fail\]$/m)
})

test('the version line in a platform file matches the newest version it names', async () => {
	for (const stem of ['network', 'performance', 'background-work']) {
		const source = await readFile(join(packagedSkillDir, 'platform', `${stem}.md`), 'utf8')
		const line = source.split(/\r?\n/).find((text) => text.startsWith('Platform versions named in this file'))
		assert.ok(line, `${stem} has a version line`)

		const rest = source.replace(line, '')
		for (const [label, pattern] of [
			['Android API', /\bAPI (?:level )?(\d{2})\b/g],
			['Android', /\bAndroid (\d{2})\b/g],
			['iOS', /\biOS (\d{2})\b/g],
		] as const) {
			const named = [...rest.matchAll(pattern)].map((match) => Number(match[1]))
			const claimed = new RegExp(`\\b${label} (\\d{2})\\b`).exec(line)
			if (claimed && named.length > 0) {
				assert.equal(Number(claimed[1]), Math.max(...named), `${stem}: ${label}`)
			}
		}
	}
})

const BRIEF = `---
target: lib/screen.dart
user_goal: know whether to leave now or wait
context:
  environment: on a platform, outdoors
  posture: standing
  hands: one
  attention: a glance
  session_length: seconds
  frequency: many times a day
  interruption: constant
  urgency: high
primary_action: "Set alert"
states:
  loading: a placeholder in the shape of the figure
  empty: no departures today, says when service resumes
  error: retry, keeping the chosen stop
  offline: the last timetable, carrying its age
  partial: n/a, the board loads whole or fails
  permission: n/a, nothing here is behind a grant
scope:
  open: [offline]
  closed:
    lists: later departures are a strip of three, not a list
  auto_excluded: [chat, camera]
---

# Departures
`

const WIREFRAME = `<!-- explore
Default      top bar, filter chips, equal cards, pinned button
Context      standing on a platform, one hand, a glance every minute or so
Candidates   A "timetable" (conventional), B "departure board" (spatial), C "countdown" (contextual)
Distance     A/B 5, A/C 4, B/C 3
Chosen       B, because the next departure is the whole job and A buries it in a list
Lost         A reads as a schedule to study, C hides later departures behind a gesture
-->
<!doctype html>
<div class="frame" style="background:#f4f4f4;color:#222"></div>
`

async function project(brief: string, wireframe: string | null = WIREFRAME): Promise<string> {
	const cwd = await mkdtemp(join(tmpdir(), 'trunative-'))
	await mkdir(join(cwd, 'lib'), { recursive: true })
	await mkdir(join(cwd, '.trunative', 'screens'), { recursive: true })
	await writeFile(join(cwd, 'lib', 'screen.dart'), '')
	await writeFile(join(cwd, '.trunative', 'screens', 'departures.md'), brief)
	if (wireframe !== null) {
		await writeFile(join(cwd, '.trunative', 'screens', 'departures.wireframe.html'), wireframe)
	}
	return cwd
}

async function checks(brief: string, wireframe?: string | null): Promise<number> {
	const cwd = await project(brief, wireframe)
	try {
		return await spec({ cwd, paths: [] })
	} finally {
		await rm(cwd, { recursive: true, force: true })
	}
}

test('a brief with all six fields passes the checker', async () => {
	assert.equal(await checks(BRIEF), 0)
})

test('a brief with no context, or with a context key missing, fails it', async () => {
	for (const broken of [
		BRIEF.replace(/context:\n(  .+\n){8}/, ''),
		BRIEF.replace('  hands: one\n', ''),
		BRIEF.replace('auto_excluded: [chat, camera]', 'auto_excluded: [chat, offline]'),
	]) {
		assert.equal(await checks(broken), 1)
	}
})

test('a primary action is one label, two labels joined by or or then, a conditional label, a gesture, or none with its reason', async () => {
	for (const value of [
		'"Start" or "Stop"',
		'"Start" then "Stop"',
		'"Pay {total} with Pix"',
		'"Try again" when offline',
		'gesture: swipe up for the next departure',
		'none, the screen is read and each row opens its own detail',
			'"Add {amount}" when an amount is typed, otherwise "Add deposit"',
			'"Join the live" when a live is ending, otherwise gesture: swipe up for the next video',
	]) {
		assert.equal(await checks(BRIEF.replace('"Set alert"', value)), 0, value)
	}
	for (const value of [
		'Set alert',
		'none',
		'"Open a row; the screen reads and carries no filled button"',
		'"Start, or Stop when the machine is running"',
		'"Try again" when',
			'"Start" otherwise "Open a row; the screen reads and carries no filled button"',
		'gesture:',
	]) {
		assert.equal(await checks(BRIEF.replace('"Set alert"', value)), 1, value)
	}
})

test('a brief needs a wireframe carrying the explore record, every pair over the floor', async () => {
	assert.equal(await checks(BRIEF, null), 1)
	assert.equal(await checks(BRIEF, WIREFRAME.replace(/<!-- explore[\s\S]*?-->\n/, '')), 1)
	assert.equal(await checks(BRIEF, WIREFRAME.replace('B/C 3', 'B/C 2')), 1)
	assert.equal(await checks(BRIEF, WIREFRAME.replace(/^Lost .*\n/m, '')), 1)
})

test('a Research line is optional, and when present names a source or says none', async () => {
	const withResearch = (line: string): string => WIREFRAME.replace(/^(Context .*)\n/m, `$1\n${line}\n`)
	for (const line of [
		'Research     the category leads with one figure; primary: the operator engineering post; secondary: a teardown page',
		'Research     none, no web tool',
	]) {
		assert.equal(await checks(BRIEF, withResearch(line)), 0, line)
	}
	for (const line of [
		'Research     the category leads with one figure, widely agreed',
		'Research     primary: none, secondary: none',
	]) {
		assert.equal(await checks(BRIEF, withResearch(line)), 1, line)
	}
})

test('a paywall or first run brief needs a Preview line in its explore record', async () => {
	const run = async (name: string, wireframe: string): Promise<number> => {
		const cwd = await project(BRIEF, null)
		try {
			await writeFile(join(cwd, '.trunative', 'screens', `${name}.md`), BRIEF)
			await writeFile(join(cwd, '.trunative', 'screens', `${name}.wireframe.html`), wireframe)
			await rm(join(cwd, '.trunative', 'screens', 'departures.md'))
			return await spec({ cwd, paths: [] })
		} finally {
			await rm(cwd, { recursive: true, force: true })
		}
	}
	const preview = WIREFRAME.replace(/^(Context .*)\n/m, '$1\nPreview      a.png against b.png, warm and illustrated against dark and photographic\n')
	assert.equal(await run('paywall', WIREFRAME), 1)
	assert.equal(await run('paywall', preview), 0)
	assert.equal(await run('departures', WIREFRAME), 0)
})

test('the review runs a premium pass the loop waits on, and the explore step reads the cards', async () => {
	const review = await readFile(join(packagedSkillDir, 'flow', 'review.md'), 'utf8')
	const explore = await readFile(join(packagedSkillDir, 'flow', 'explore.md'), 'utf8')
	const entry = await readFile(join(packagedSkillDir, 'SKILL.md'), 'utf8')
	assert.match(review, /### The premium pass/)
	assert.match(review, /each of the four axes of the premium pass is at 4 or more/)
	assert.match(entry, /premium pass/)
	assert.match(entry, /every axis is 4 or more/)
	for (const kind of ['paywall', 'onboarding', 'home', 'store-screenshots', 'app-icon']) {
		assert.ok(review.includes(`references/premium-${kind}.md`), `review cites ${kind}`)
		assert.ok(explore.includes(`references/premium-${kind}.md`), `explore cites ${kind}`)
	}
})

test('every premium card has all its fields, and paywalls and first runs have twenty', async () => {
	const fields = ['Image', 'Big idea', 'Key concepts', 'Steal this', 'Use it if']
	for (const [kind, minimum] of [['paywall', 20], ['onboarding', 20], ['home', 20], ['store-screenshots', 20], ['app-icon', 20]] as const) {
		const text = await readFile(join(packagedSkillDir, 'references', `premium-${kind}.md`), 'utf8')
		const cards = text.split(/^### /m).slice(1)
		assert.ok(cards.length >= minimum, `${kind} has ${cards.length} cards`)
		for (const card of cards) {
			for (const field of fields) {
				assert.ok(card.includes(`**${field}:**`), `${kind}: ${card.split('\n')[0]} has no ${field}`)
			}
		}
	}
})

test('the build brief of the base is under a third of the base files, and names every base rule', async () => {
	const base = (await readHeuristics(packagedSkillDir)).filter((file) => file.rules.length > 0)
	const out = execFileSync('yarn', ['-s', 'tsx', 'src/cli.ts', 'rubric', '--format', 'brief'], { encoding: 'utf8', shell: true })
	const indexed = (await readGraph()).index.base
	let size = 0
	for (const file of indexed) {
		size += (await readFile(join(packagedSkillDir, file), 'utf8')).length
		for (const rule of base.find((entry) => `heuristics/${entry.file}.md` === file)?.rules ?? []) {
			assert.ok(out.includes(`\`${rule.id}\``), `${rule.id} is in the brief`)
		}
	}
	assert.ok(out.length < size / 3, `${out.length} against ${size}`)
})

test('the premium evaluation records four axes per screen and refuses a value nobody measured', async () => {
	const { makeRun, mean } = await import('../evals/premium/record.js')
	const run = makeRun('sha256:abc123', { paywall: [4, 4, 3, 5], home: [3, 3, 3, 3] })
	assert.deepEqual(run.missing, ['onboarding', 'list', 'settings'])
	assert.equal(mean(run), 3.5)
	assert.throws(() => makeRun('sha256:abc123', { paywall: [4, 4, 3] }))
	assert.throws(() => makeRun('sha256:abc123', { paywall: [4, 4, 3, 6] }))
	assert.throws(() => makeRun('sha256:abc123', { cart: [4, 4, 3, 4] }))
	assert.throws(() => makeRun('abc', { paywall: [4, 4, 3, 4] }))
})

test('every premium rule is asked in the checklist, and none of them cites a source', async () => {
	const text = await readFile(join(packagedSkillDir, 'heuristics', 'premium-patterns.md'), 'utf8')
	const ids = [...text.matchAll(/<Rule id="(prem-[a-z-]+)"/g)].map((match) => match[1]!)
	assert.ok(ids.length >= 36)
	for (const id of ids) {
		assert.ok(text.includes(`<Verify rule="${id}">`), `${id} has a Check line`)
	}
	assert.doesNotMatch(text, /https?:\/\/|x\.com|^Source:/m)
})

/** A project from the passing brief, changed by setup, checked by run, then removed. */
async function inProject<T>(
	setup: (cwd: string) => Promise<void>,
	run: (cwd: string) => Promise<T>,
	brief = BRIEF,
): Promise<T> {
	const cwd = await project(brief)
	try {
		await setup(cwd)
		return await run(cwd)
	} finally {
		await rm(cwd, { recursive: true, force: true })
	}
}

const nothing = async (): Promise<void> => {}

test('a folder argument stands for the briefs inside it', async () => {
	await inProject(nothing, async (cwd) => {
		assert.equal(await spec({ cwd, paths: ['.trunative/screens'] }), 0)
		assert.equal(await spec({ cwd, paths: ['.trunative/screens/'] }), 0)
	})
	await inProject(
		nothing,
		async (cwd) => assert.equal(await spec({ cwd, paths: ['.trunative/screens'] }), 1),
		BRIEF.replace('"Set alert"', 'Set alert'),
	)
})

test('coverage lists the screen files no brief targets, and never fails', async () => {
	await inProject(
		async (cwd) => {
			await mkdir(join(cwd, 'lib', 'settings'), { recursive: true })
			await mkdir(join(cwd, 'test'), { recursive: true })
			await writeFile(join(cwd, 'lib', 'settings', 'settings_screen.dart'), '')
			await writeFile(join(cwd, 'lib', 'settings', 'settings_screen.g.dart'), '')
			await writeFile(join(cwd, 'lib', 'row_tile.dart'), '')
			await writeFile(join(cwd, 'test', 'home_screen.dart'), '')
		},
		async (cwd) => {
			const briefs = ['.trunative/screens/departures.md']
			assert.deepEqual(await uncovered(cwd, briefs), ['lib/settings/settings_screen.dart'])
			assert.equal(await spec({ cwd, paths: [], coverage: true }), 0)

			await writeFile(
				join(cwd, '.trunative', 'screens', 'settings.md'),
				BRIEF.replace('lib/screen.dart', 'lib/settings/settings_screen.dart'),
			)
			assert.deepEqual(await uncovered(cwd, [...briefs, '.trunative/screens/settings.md']), [])
		},
	)
})

function git(cwd: string, args: string[], date?: string): void {
	execFileSync('git', ['-c', 'user.name=test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgsign=false', ...args], {
		cwd,
		stdio: 'ignore',
		env: date ? { ...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date } : process.env,
	})
}

test('a target committed after its brief is reported stale', async () => {
	await inProject(
		async (cwd) => {
			git(cwd, ['init', '-q'])
			git(cwd, ['add', '.'])
			git(cwd, ['commit', '-q', '--no-verify', '-m', 'brief'], '2026-01-01T00:00:00Z')
		},
		async (cwd) => {
			assert.equal(await spec({ cwd, paths: [] }), 0)
			await writeFile(join(cwd, 'lib', 'screen.dart'), '// changed\n')
			git(cwd, ['commit', '-q', '--no-verify', '-am', 'screen'], '2026-01-02T00:00:00Z')
			assert.equal(await spec({ cwd, paths: [] }), 1)
		},
	)
})

test('an import that reaches an extra file the brief shut reopens it', async () => {
	// The brief auto-excludes camera.
	await inProject(
		(cwd) => writeFile(join(cwd, 'lib', 'screen.dart'), "import 'package:camera/camera.dart';\n"),
		async (cwd) => assert.equal(await spec({ cwd, paths: [] }), 1),
	)
	// One level down, through the widget the screen delegates to.
	await inProject(
		async (cwd) => {
			await mkdir(join(cwd, 'lib', 'widgets'), { recursive: true })
			await writeFile(join(cwd, 'lib', 'screen.dart'), "import 'widgets/scanner.dart';\n")
			await writeFile(join(cwd, 'lib', 'widgets', 'scanner.dart'), "import 'package:mobile_scanner/mobile_scanner.dart';\n")
		},
		async (cwd) => assert.equal(await spec({ cwd, paths: [] }), 1),
	)
	// A paywall package reopens the subscriptions file a brief shut.
	await inProject(
		(cwd) => writeFile(join(cwd, 'lib', 'screen.dart'), "import 'package:adapty_flutter/adapty_flutter.dart';\n"),
		async (cwd) => assert.equal(await spec({ cwd, paths: [] }), 1),
		BRIEF.replace('auto_excluded: [chat, camera]', 'auto_excluded: [chat, camera, subscriptions]'),
	)
	// A capability the brief never shut is no finding.
	await inProject(
		(cwd) => writeFile(join(cwd, 'lib', 'screen.dart'), "import 'package:share_plus/share_plus.dart';\n"),
		async (cwd) => assert.equal(await spec({ cwd, paths: [] }), 0),
	)
	// A C# `using` is an import line, so a Unity script reaches the same check.
	await inProject(
		async (cwd) => {
			await mkdir(join(cwd, 'Assets', 'Scripts'), { recursive: true })
			await writeFile(join(cwd, 'Assets', 'Scripts', 'Results.cs'), 'using GoogleMobileAds.Api;\n')
		},
		async (cwd) => assert.equal(await spec({ cwd, paths: [] }), 1),
		BRIEF.replace('lib/screen.dart', 'Assets/Scripts/Results.cs').replace(
			'auto_excluded: [chat, camera]',
			'auto_excluded: [chat, camera, ads]',
		),
	)
})

test('a brief that shuts localisation fails once the project ships two locales', async () => {
	const brief = BRIEF.replace('auto_excluded: [chat, camera]', 'auto_excluded: [chat, camera, l10n]')
	const translations = async (cwd: string, names: string[]): Promise<void> => {
		await mkdir(join(cwd, 'assets', 'translations'), { recursive: true })
		for (const name of names) {
			await writeFile(join(cwd, 'assets', 'translations', name), '{}')
		}
	}
	await inProject(
		(cwd) => translations(cwd, ['en.json']),
		async (cwd) => assert.equal(await spec({ cwd, paths: [] }), 0),
		brief,
	)
	await inProject(
		(cwd) => translations(cwd, ['en.json', 'pt-BR.json']),
		async (cwd) => assert.equal(await spec({ cwd, paths: [] }), 1),
		brief,
	)
})

test('doctor fails a STACK.md that cites a rule id that does not exist', async () => {
	const cwd = await mkdtemp(join(tmpdir(), 'trunative-'))
	try {
		await mkdir(join(cwd, '.trunative'), { recursive: true })
		const stack = join(cwd, '.trunative', 'STACK.md')
		await writeFile(stack, 'Stack: flutter\n\n## Accepted exceptions\n\n- `type-scaling` capped on the board.\n')
		assert.equal((await checkStackCitations(cwd))?.ok, true)

		await writeFile(stack, 'Stack: flutter\n\n## Accepted exceptions\n\n- `l10n-hardcoded` on the debug screen.\n')
		const check = await checkStackCitations(cwd)
		assert.equal(check?.ok, false)
		assert.match(check!.detail, /l10n-hardcoded/)
	} finally {
		await rm(cwd, { recursive: true, force: true })
	}
})

test('detect leaves out what a path-scoped exception excepts, and nothing else', async () => {
	assert.ok(matchesGlob('lib/templates/cover.dart', 'lib/templates/**'))
	assert.ok(matchesGlob('lib/templates/cover.dart', 'lib/templates'))
	assert.ok(matchesGlob('lib/b.dart', 'lib/**/b.dart'))
	assert.ok(matchesGlob('lib/a/c/b.dart', 'lib/**/b.dart'))
	assert.ok(!matchesGlob('lib/screens/home.dart', 'lib/templates/**'))
	assert.ok(!matchesGlob('lib/templates/a/cover.dart', 'lib/templates/*.dart'))

	const cwd = await mkdtemp(join(tmpdir(), 'trunative-'))
	try {
		await mkdir(join(cwd, 'lib', 'templates'), { recursive: true })
		await writeFile(join(cwd, 'lib', 'templates', 'cover.dart'), 'final style = TextStyle(fontSize: 14);\n')
		assert.equal(await detect({ cwd, only: ['type-scale'] }), 2)

		await writeFile(
			join(cwd, 'STACK.md'),
			'Stack: flutter\n\n- `type-scale` in `lib/templates/**`: the covers are artwork, the chrome around them scales.\n',
		)
		assert.equal(await detect({ cwd, only: ['type-scale'] }), 0)

		await writeFile(join(cwd, 'lib', 'home.dart'), 'final style = TextStyle(fontSize: 14);\n')
		assert.equal(await detect({ cwd, only: ['type-scale'] }), 2)
	} finally {
		await rm(cwd, { recursive: true, force: true })
	}
})

test('install refuses to replace a copy a newer trunative wrote', async () => {
	const cwd = await mkdtemp(join(tmpdir(), 'trunative-'))
	try {
		await mkdir(join(cwd, '.trunative'), { recursive: true })
		await writeFile(
			join(cwd, '.trunative', 'skill.lock'),
			JSON.stringify({ version: '999.0.0', skill: 'trunative', hash: '', installedAt: '', targets: [] }),
		)
		assert.equal(await install({ cwd, version: '1.0.0' }), 1)
	} finally {
		await rm(cwd, { recursive: true, force: true })
	}
})

test('install removes a full copy beside the one it writes, and doctor flags one', async () => {
	const cwd = await mkdtemp(join(tmpdir(), 'trunative-'))
	try {
		const full = join(cwd, '.claude', 'skills', 'trunative-full')
		await mkdir(full, { recursive: true })
		await writeFile(join(full, 'SKILL.md'), '')
		assert.equal(await doctor({ cwd, version: '1.0.0' }), 1)
		assert.equal(await install({ cwd, version: '1.0.0' }), 0)
		await assert.rejects(stat(full))
	} finally {
		await rm(cwd, { recursive: true, force: true })
	}
})
