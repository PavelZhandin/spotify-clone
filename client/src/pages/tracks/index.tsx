import React, { useState } from "react";
import { NextThunkDispatch, wrapper } from "@/store";
import { searchTracks } from "@/store/actions/track";
import MainLayout from "@/components/MainLayout";
import { Box, Button, Card, Grid, TextField } from "@mui/material";
import { TrackList } from "@/components/TrackList";
import { useRouter } from "next/router";
import { useTypedSelector } from "@/hooks/useTypedSelector";
import { useDispatch } from "react-redux";

export default function Index () {
    const router = useRouter();
    const { tracks, error } = useTypedSelector(state=> state.tracks);
    const [query, setQuery] = useState('');
    const dispatch = useDispatch() as NextThunkDispatch;
    const [timer, setTimer] = useState<NodeJS.Timeout | null>(null);

    const  search = async (e: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(e.target.value);
        if (timer) {
            clearTimeout(timer);
        }
        const timeout = setTimeout(async () => {
                await dispatch(await searchTracks(e.target.value));
        }, 500);

        setTimer(timeout)
    }
    
    if (error) {
        return (
            <MainLayout>
                <h1>{error}</h1>
            </MainLayout>
        );
    }

    return (
        <MainLayout title={"Список треков - музыкальная площадка"}>    
            <Grid container justifyContent='center'>
                <Card style={{ width: 900 }}>
                    <Box p={ 3 }>
                        <Grid container justifyContent='space-between'>
                            <h1>Список треков</h1>
                            <Button onClick={ ()=> router.push('/tracks/create')} >
                                Загрузить
                            </Button>
                        </Grid>
                    </Box>

                    <TextField 
                        fullWidth
                        value={ query }
                        onInput={ search }
                    />

                    <TrackList tracks={ tracks } />
                </Card>
            </Grid>
        </MainLayout>
    );
}

export const getServerSideProps = wrapper.getServerSideProps((store) => async () => {
    await store.dispatch(searchTracks())
    return {props: { }};
});
