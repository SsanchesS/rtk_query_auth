import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";
import type { TypeDispatch, TypeState } from "../store/store";
export const useAppDispatch = useDispatch.withTypes<TypeDispatch>()
export const useAppSelector: TypedUseSelectorHook<TypeState> = useSelector 