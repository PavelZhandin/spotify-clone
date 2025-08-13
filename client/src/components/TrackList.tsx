import { JSX } from "react";
import { Box, Grid } from "@mui/material";
import { ITrack } from "../types/track";
import { TrackItem } from "./TrackItem";
import { useTypedSelector } from "@/hooks/useTypedSelector";

interface IProps {
    tracks: ITrack[];
}


export function TrackList ({ tracks }: IProps): JSX.Element {
    const { active } = useTypedSelector(state => state.player);

    return (
        <Grid container direction='column'>
            <Box p={2}>
                {tracks.map((track, index) => (
                    <TrackItem key={index} track={ track } active />
                ))}
            </Box>
        </Grid>
    )
}
