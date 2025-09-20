
import {legacy_createStore} from "redux";

const initialState = {
    counter:10,
    todo:[],
    auth:false
}

// action = {type: "", payload: 1}

const reducerFunction = (state, action)=>{

    switch(action.type){
        case "INCREMENT_COUNT":
            return {...state, counter : state.counter + action.payload};
        case "DECREMENT_COUNT":
            return {...state, counter: state.counter - action.payload};
        default:
            console.log("type doesn't match");
            return state;
    }

}


export const store = legacy_createStore(reducerFunction, initialState)
