import { ADD_TO_CART } from "../constants";

export default function cardItem(state=[],action){
    console.log("reducer data :", action)
    switch(action.type){
        case ADD_TO_CART:
            return [
                ...state,
               { cardData: action.data}
            ]
        break;
        default:
            return state;
    }
}