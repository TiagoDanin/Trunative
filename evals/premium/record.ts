import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const SCREENS = ['paywall', 'onboarding', 'home', 'list', 'settings'] as const
export const AXES = ['first_look', 'finish', 'identity', 'desire'] as const

export interface Run {
	date: string
	skill: string
	scores: Record<string, number[]>
	missing: string[]
}

/** Checks a run's scores and returns the run, or throws on a value nobody could have measured. */
export function makeRun(skill: string, scores: Record<string, number[]>, date = new Date().toISOString().slice(0, 16)): Run {
	if (!/^sha256:[0-9a-f]+/.test(skill)) {
		throw new Error('--skill takes the hash in .trunative/skill.lock, as sha256:...')
	}
	for (const [screen, axes] of Object.entries(scores)) {
		if (!(SCREENS as readonly string[]).includes(screen)) {
			throw new Error(`unknown screen ${screen}`)
		}
		if (axes.length !== AXES.length || axes.some((value) => !Number.isInteger(value) || value < 1 || value > 5)) {
			throw new Error(`${screen} needs ${AXES.length} integers from 1 to 5, ${AXES.join(', ')}`)
		}
	}
	return { date, skill, scores, missing: SCREENS.filter((screen) => !(screen in scores)) }
}

/** The mean per run, over the screens it has, so two versions of the skill read on one line. */
export function mean(run: Run): number {
	const all = Object.values(run.scores).flat()
	return all.length === 0 ? 0 : Math.round((all.reduce((sum, value) => sum + value, 0) / all.length) * 100) / 100
}

const here = dirname(fileURLToPath(import.meta.url))

async function main(): Promise<void> {
	const args = process.argv.slice(2)
	const flag = (name: string): string | undefined => args[args.indexOf(`--${name}`) + 1]
	const skill = flag('skill')
	const scores = flag('scores')
	if (!skill || !scores) {
		console.error('usage: record.ts --skill sha256:... --scores \'{"paywall":[4,4,3,4]}\'')
		process.exit(1)
	}
	const file = join(here, 'scores.json')
	const history = JSON.parse(await readFile(file, 'utf8')) as Run[]
	const run = makeRun(skill, JSON.parse(scores) as Record<string, number[]>)
	history.push(run)
	await writeFile(file, `${JSON.stringify(history, undefined, '\t')}\n`)
	const last = history.at(-2)
	console.log(`recorded: mean ${mean(run)}${run.missing.length ? `, not generated: ${run.missing.join(', ')}` : ''}${last ? `, previous ${mean(last)}${last.skill === run.skill ? '' : ' (skill hash moved)'}` : ', first run'}`)
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	await main()
}
