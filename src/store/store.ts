// src/store/store.ts
import { createStore } from "redux";

// Định nghĩa User
export interface User {
  id: number;
  userName: string;
  gender: string;
  dateBirth: string;
  address: string;
}

// Định nghĩa State
export interface State {
  users: User[];
}

// Dữ liệu khởi tạo
const initialState: State = {
  users: [
    {
      id: 1,
      userName: "Nguyễn Văn A",
      gender: "Nam",
      dateBirth: "20/11/2023",
      address: "Thanh Xuân, Hà Nội",
    },
    {
      id: 2,
      userName: "Nguyễn Thị B",
      gender: "Nữ",
      dateBirth: "20/11/2023",
      address: "Cầu Giấy, Hà Nội",
    },
  ],
};

// Định nghĩa Action
type Action =
  | { type: "ADD_USER"; payload: User }
  | { type: "DELETE_USER"; payload: number }
  | { type: "UPDATE_USER"; payload: User };

// Reducer
function userReducer(state = initialState, action: Action): State {
  switch (action.type) {
    case "ADD_USER":
      return { ...state, users: [...state.users, action.payload] };
    case "DELETE_USER":
      return { ...state, users: state.users.filter((u) => u.id !== action.payload) };
    case "UPDATE_USER":
      return {
        ...state,
        users: state.users.map((u) =>
          u.id === action.payload.id ? { ...u, ...action.payload } : u
        ),
      };
    default:
      return state;
  }
}

// Tạo store
const store = createStore(userReducer);

export default store;
