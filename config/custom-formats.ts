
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
    'Ultimate Dynamax Mod',
    'Team Preview',
    'Cancel Mod',
    'HP Percentage Mod',
    'Max Team Size = 6',
    'Max Move Count = 4',
    'Max Level = 100',
],
    },


{
    name: "[Gen 9] Ultimate Mega Only",
    mod: 'gen9',
    gameType: 'singles',
    rated: false,
    searchShow: false,
    challengeShow: true,
    tournamentShow: true,
    ruleset: [
        '[Gen 9] Ultimate Free Singles',
        '!Ultimate Dynamax Mod',
        'Dynamax Clause',
        'Z-Move Clause',
        'CFZ Clause',
        'Terastal Clause',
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
    'Ultimate Dynamax Mod',
    'Team Preview',
    'Cancel Mod',
    'HP Percentage Mod',
    'Max Team Size = 6',
    'Max Move Count = 4',
    'Max Level = 100',
],
    },
];
