
import type { FormatList } from '../sim/dex-formats';

export const Formats: FormatList = [
    {
        section: "Pokemon Ultimate",
        column: 1,
    },

    {
        name: "[Gen 9] Ultimate Free Singles",
        mod: 'gen9',
        gameType: 'singles',
        rated: false,
        searchShow: false,
        challengeShow: true,
        tournamentShow: true,
        ruleset: [
            'NatDex Mod',
            'Team Preview',
            'Cancel Mod',
            'HP Percentage Mod',
            'Max Team Size = 6',
            'Max Move Count = 4',
            'Max Level = 100',
        ],
    },

    {
        name: "[Gen 9] Ultimate Free Doubles",
        mod: 'gen9',
        gameType: 'doubles',
        rated: false,
        searchShow: false,
        challengeShow: true,
        tournamentShow: true,
        ruleset: [
            'NatDex Mod',
            'Team Preview',
            'Cancel Mod',
            'HP Percentage Mod',
            'Max Team Size = 6',
            'Max Move Count = 4',
            'Max Level = 100',
        ],
    },
];
