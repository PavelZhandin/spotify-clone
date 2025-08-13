import { ETrackActionTypes, TrackAction } from "@/types/track"
import axios from "axios"
import { Dispatch } from "react"

 export const searchTracks = (query?: string) =>{

    return async (dispatch: Dispatch<TrackAction>) => {
        try {
            const response = await axios.get('http://localhost:5000/tracks/search?query=' + query);
            dispatch({type: ETrackActionTypes.FETCH_TRACKS, payload: response.data })            

        } catch (error) {
            dispatch({
                type: ETrackActionTypes.FETCH_TRACKS_ERROR,
                payload: `Error during fetching tracks list: ${String(error)}`,
            })
        }
    }
 }
