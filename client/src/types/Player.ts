import { ITrack } from "./track";

export interface PlayerState {
    active: null | ITrack;
    volume: number;
    duration: number;
    currentTime: number;
    pause: boolean;
}

export enum EPlayerActionTypes {
    PLAY = 'PLAY',
    PAUSE = 'PAUSE',
    SET_ACTIVE = 'SET_ACTIVE',
    SET_DURATION = 'SET_DURATION',
    SET_CURRENT_TIME = 'SET_CURRENT_TIME',
    SET_VOLUME = 'SET_VOLUME',
}

export interface PlayAction {
    type: EPlayerActionTypes.PLAY;
}
export interface PauseAction {
    type: EPlayerActionTypes.PAUSE;
}

export interface SetActiveAction {
    type: EPlayerActionTypes.SET_ACTIVE;
    payload: ITrack;
}

export interface SetDurationAction {
    type: EPlayerActionTypes.SET_DURATION;
    payload: number;
}

export interface SetCurrentTimeAction {
    type: EPlayerActionTypes.SET_CURRENT_TIME;
    payload: number;
}

export interface SetVolumeAction {
    type: EPlayerActionTypes.SET_VOLUME;
    payload: number;
}


export type PlayerAction = 
    PlayAction
    | PauseAction
    | SetActiveAction
    | SetCurrentTimeAction
    | SetDurationAction
    | SetVolumeAction;
