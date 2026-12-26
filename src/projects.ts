import { works, type Service } from "./data";
import config from "../site.config.json";

export const filters = {
  all: "Все",
  cards: "Карточки товаров",
  sites: "Сайты",
  ads: "Графика",
  maps: "Яндекс Карты",
};
export type Filter = keyof typeof filters;
export type Project = {
  slug: string;
  name: string;
  category: string;
  kind: Exclude<Filter, "all">;
  service: Service;
  color: string;
  detail: string;
  features: readonly string[];
};
const websites: Project[] = works.map((site) => ({
  ...site,
  kind: "sites",
  service: site.group === "makers" ? "catalog" : "business",
}));
export const cashew: Project = {
  slug: "yoggu-cashew",
  name: "Кешью в тыквенном йогурте",
  category: "Обложка для маркетплейса",
  kind: "cards",
  service: "cards",
  color: "#ffbe7d",
  detail:
    "Концепция для «Йоггу». Крупное название легко прочитать в ленте, а орехи и цвет фона подсказывают вкус. Визуализация упаковки создана с помощью ИИ, мелкие детали могут отличаться от оригинала.",
  features: ["Композиция", "Типографика", "Обложка"],
};
const hotel: Project = {
  slug: "local",
  name: "Городской дом",
  category: "Оформление профиля на Картах",
  kind: "maps",
  service: "maps",
  color: "#e7ead8",
  detail:
    "Эскиз витрины гостиницы. В обложке показываю номер при дневном свете. В подборке ниже — категории номеров, чтобы гость мог сравнить варианты до перехода на сайт. Для эскиза использованы фотографии из демосайта «Городской дом».",
  features: ["Обложка", "Подбор фото", "Витрина услуг"],
};
// For the optional self-contained file the packager supplies local image data.
const portable = import.meta.env.MODE === "portable";
declare const __portfolioImages: Record<string, string>;
export const publicFile = (file: string) =>
  portable ? __portfolioImages[file] : import.meta.env.BASE_URL + file;
export const website = (slug: string) =>
  (portable ? config.siteUrl : import.meta.env.BASE_URL) +
  "works/" +
  slug +
  "/";
export const asset = (file: string) => publicFile("images/" + file);

const graphic = (
  slug: string,
  name: string,
  category: string,
  color: string,
  detail: string,
  features: string[],
  kind: "ads" | "cards" = "cards",
): Project => ({
  slug,
  name,
  category,
  color,
  detail,
  features,
  kind,
  service: kind === "ads" ? "graphics" : "cards",
});
const product = "Карточка товара";
const shoe = graphic(
  "shoe",
  "Кроссовки",
  product,
  "#dfd9cd",
  "Лёгкость кроссовок показана через движение ткани и перо. Вес вынесен в отдельную плашку, а подписи оставлены на спокойном фоне.",
  ["Обувь", "Композиция", "Инфографика"],
);
const dpn = graphic(
  "dpn",
  "DPN",
  "Рекламный баннер",
  "#173364",
  "Вертикальный баннер для мобильного сервиса. Яркие элементы ведут взгляд от заголовка к интерфейсу на экране телефона и кнопке внизу.",
  ["Баннер", "Мобильный формат"],
  "ads",
);
const asus = graphic(
  "asus",
  "ASUS Vivobook",
  product,
  "#14264c",
  "Световой акцент на экране помогает выделить ноутбук на тёмном фоне. Параметры собраны в один ряд с пиктограммами.",
  ["Электроника", "Пиктограммы"],
);
const brand = graphic(
  "tdc",
  "TechDocConsult",
  "Логотип и фирменный стиль",
  "#2d3235",
  "Буквы названия и силуэт документа объединены в одном знаке. На макетах показано, как он работает на разных фонах, визитке и вывеске.",
  ["Монограмма", "Логотип", "Мокапы"],
  "ads",
);
const redmi = graphic(
  "redmi",
  "Xiaomi Redmi",
  product,
  "#afa18c",
  "Два ракурса показывают экран и модуль камер. Вариант памяти и название модели видны рядом с товаром.",
  ["Электроника", "Инфографика"],
);
const pot = graphic(
  "pot",
  "Кастрюля с крышкой",
  product,
  "#e1d5c8",
  "Вместимость и диаметр стоят рядом, чтобы покупатель мог быстро сравнить разные варианты одной модели.",
  ["Посуда", "Размеры", "Выноски"],
);
const skirt = graphic(
  "ballet",
  "Balletcore",
  product,
  "#ddd7cf",
  "Предметная композиция с крупным силуэтом мини-юбки. Размерный ряд выделен розовым акцентом, особенности показаны значками.",
  ["Одежда", "Типографика"],
);
const wood = graphic(
  "b3",
  "Мебель на заказ",
  "Логотип мастерской",
  "#342d23",
  "Плавная пластика знака и древесная фактура отсылают к работе с натуральными материалами.",
  ["Брендинг", "Знак"],
  "ads",
);
const poco = graphic(
  "poco",
  "POCO C81 Pro",
  product,
  "#b28645",
  "Смартфон показан спереди и сзади. Цифры вынесены на контрастные поля, чтобы можно было найти нужный параметр с первого взгляда.",
  ["Электроника", "Типографика"],
);
export const projects: Project[] = [
  shoe,
  websites[4],
  asus,
  websites[0],
  dpn,
  hotel,
  cashew,
  websites[1],
  brand,
  websites[3],
  redmi,
  skirt,
  websites[2],
  pot,
  wood,
  websites[5],
  poco,
];
