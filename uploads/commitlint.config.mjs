export default {
	extends: ["@commitlint/config-conventional"],
	parserPreset: {
		parserOpts: {
			headerPattern: /^(\w*)(?:\((.*)\))?(?:\[task:([a-zA-Z0-9-]+)\])?: (.*)$/,
			headerCorrespondence: ["type", "scope", "ticket", "subject"],
		},
	},
	rules: {
		"type-enum": [2, "always", ["feat", "fix", "docs", "style", "refactor", "perf", "test", "chore", "revert", "wip"]],
		"header-max-length": [0, "always", 100],
	},
};
