import { createWrapper } from 'next-redux-wrapper';
import { AnyAction, applyMiddleware, createStore } from 'redux';
import { RootState, reducer } from './reducers';
import { thunk, ThunkDispatch } from 'redux-thunk';

export type NextThunkDispatch = ThunkDispatch<RootState, void, AnyAction>

const makeStore = () => createStore(reducer, applyMiddleware(thunk));

export const wrapper = createWrapper(makeStore, {debug: true});
