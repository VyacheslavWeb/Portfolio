import no_avatar from "../img/MainPage/Reviews/no_avatar.svg";

const kworkProfileLink = "https://kwork.ru/user/vyacheslav2004cher";

export const reviewsList: IReview[] = [
    {
        id: 1,
        text: "Заказ выполнен в срок, результатом очень доволен, рекомендую",
        customer: {
            avatar: no_avatar,
            name: "ddy0",
        },
        orderSource: "Kwork",
        orderLink: kworkProfileLink,
    },
    {
        id: 2,
        text: `Была задача - реализовать сайт для РМ (полный текст отзыва в профиле)`,
        customer: {
            avatar: no_avatar,
            name: "Элина Бакаева",
        },
        orderSource: "Kwork",
        orderLink: kworkProfileLink,
    },
];

interface IReview {
    id: number,
    text: string,
    customer: {
        avatar: string,
        name: string,
    },
    orderSource: string,
    orderLink: string,
};