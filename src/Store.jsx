import { createStore } from "redux";

const initialise={
    count:0
};

function reducer(state=initialise,action){

    switch(action.type){

        case "increment":
            return{ count: state.count+1}
          
        case "decrement":
            return {count:state.count-1}   
        default:
            return state    
    }
}

const store=createStore(reducer);

export default store;