import { EPlayerActionTypes, PlayerAction, PlayerState } from "@/types/Player"

const initialState: PlayerState = {
    pause: true,
    currentTime: 0,
    duration: 0,
    active: null,
    volume: 50,
}

export const playerReducer = (state = initialState, action: PlayerAction): PlayerState => {
    switch (action.type) {
        case EPlayerActionTypes.PAUSE:
            return {...state, pause: true }
        case EPlayerActionTypes.PLAY:
            return {...state, pause: false }
        case EPlayerActionTypes.SET_ACTIVE:
            return {...state, active: action.payload, duration: 0, currentTime: 0 }
        case EPlayerActionTypes.SET_CURRENT_TIME:
            return {...state, currentTime: action.payload }
        case EPlayerActionTypes.SET_DURATION:
            return {...state, duration: action.payload }
        case EPlayerActionTypes.SET_VOLUME:
           return {...state, volume: action.payload }
        default:
            return state
    }
}
