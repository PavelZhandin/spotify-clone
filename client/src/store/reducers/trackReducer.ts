import { ETrackActionTypes, TrackAction, TrackState } from "@/types/track"

const initialState: TrackState = {
    tracks: [],
    error: '',
}

export const trackReducer = (state = initialState, action: TrackAction) => {
    switch (action.type) {
        case ETrackActionTypes.FETCH_TRACKS_ERROR:
            return { ...state, error: action.payload } 
        case ETrackActionTypes.FETCH_TRACKS:
            return { ...state, error: '', tracks: action.payload }
        default:
            return state;
    }
}
