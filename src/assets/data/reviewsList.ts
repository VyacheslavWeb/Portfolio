import no_avatar from "../img/MainPage/Reviews/no_avatar.svg";

export const reviewsList: IReview[] = [
    {
        id: 1,
        text: "Заказ выполнен в срок, результатом очень доволен, рекомендую",
        customer: {
            avatar: no_avatar,
            name: "ddy0",
        },
        orderSource: "Kwork",
        orderLink: "https://kwork.ru/track?id=65960018",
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