import { Grid, IconButton } from "@mui/material";
import { ChangeEvent, JSX, useEffect, useRef } from "react";
import styles from './Player.module.scss';
import { Pause, PlayArrow, VolumeMute, VolumeUp } from "@mui/icons-material";
import { ITrack } from "@/types/track"; 
import { TrackProgress } from "../TrackProgress";
import { useTypedSelector } from "@/hooks/useTypedSelector";
import { useActions } from "@/hooks/useActions";

let audio: HTMLAudioElement; 

export function Player (): JSX.Element | null {
    const { pause, volume, active, duration, currentTime } = useTypedSelector(state => state.player);
    const  { playTrack, pauseTrack, setVolume, setDuration, setCurrentTime } = useActions();
    const previousVolume = useRef(volume);
    const hasVolume = volume > 0;

    const setAudio = () => {
        if(active) {
            audio.src ='http://localhost:5000/' + active.audio;
            audio.volume = volume / 100;
            audio.onloadedmetadata = () => {
                setDuration(Math.ceil(audio.duration));
            }

            audio.ontimeupdate = () => {
                setCurrentTime(Math.ceil(audio.currentTime));
            }
        }
    }

    const play = () => {
        if(pause) {
            playTrack();
            audio.play();
        } else {
            pauseTrack();
            audio.pause();
        }
    }

    useEffect(()=>{
        console.log('trigger')
        if(!audio) {
            audio = new Audio();
        } else {
            setAudio();
            play();
        }
    }, [active]);

    const changeVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
        const volumeLevel = Number(e.target.value)

        previousVolume.current = volumeLevel;
        audio.volume = Number(volumeLevel) / 100;
        setVolume(Number(volumeLevel));
    }
    
    const disableAudio = () => {
        previousVolume.current = audio.volume * 100;
        audio.volume = 0;
        setVolume(0);
    }

    const enableAudio = () => {
        audio.volume = previousVolume.current / 100;
        setVolume(previousVolume.current);
    }

    const changeCurrentTime = (e: ChangeEvent<HTMLInputElement>) => {
        audio.currentTime = Number(e.target.value)
        setCurrentTime(Number(e.target.value));
    }

    if(!active) {
        return null;
    }
 

    return (
        <div className={ styles.player }>
            <IconButton onClick={ play }>
                {pause  ? <PlayArrow /> : <Pause />}
            </IconButton>

            <Grid container direction='column' style={{width: 200, margin: '0 20px' }}>
                <div>{active.name}</div>
                <div style={{fontSize: 12, color: 'gray' }}>{active.artist}</div>
            </Grid>

            <TrackProgress left={ currentTime } right={ duration } onChange={ changeCurrentTime }
            />
                {hasVolume
                    ? <VolumeMute onClick={ disableAudio } style={{ marginLeft: 'auto' }}/> 
                    : <VolumeUp onClick={ enableAudio } style={{ marginLeft: 'auto' }} />}
                    
            
            <TrackProgress left={ volume } right={ 100 } onChange={ changeVolume }
            />
        </div>
    )
}
