import {configureStore} from "@reduxjs/toolkit";
import usersReducer from "./Features/UserSlice";
import PostReducer from "./Features/PostSlice";
const store= configureStore({
    reducer:{
        users:usersReducer,
        posts:PostReducer,
    },
});
export default store;