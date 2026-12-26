import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from ".";

/**
 * Типизированный useDispatch.
 * Знает про thunk'и, поэтому не нужно каждый раз указывать тип
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

/**
 * Типизированный useSelector.
 * Автоматический подставляет Roostate, поэтому
 * не нужно писать (state: Rootstate) в каждом компоненте
 */
export const useAppSelector = useSelector.withTypes<RootState>();