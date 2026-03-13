export const i18n = {
    defaultLocale: "en",
    locales: ["en", "id"],
} as const;

export type Locale = (typeof i18n)["locales"][number];

const dictionaries: Record<Locale, () => Promise<Record<string, unknown>>> = {
    en: () => import("../dictionaries/en.json").then((module) => module.default),
    id: () => import("../dictionaries/id.json").then((module) => module.default),
};

export const getDictionary = async (locale: Locale): Promise<Record<string, unknown>> => {
    return dictionaries[locale]?.() ?? dictionaries.en();
};
