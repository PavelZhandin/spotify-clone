import { JSX } from "@emotion/react/jsx-runtime";
import { ChangeEvent } from "react";

interface IProps {
    left: number;
    right: number;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export function TrackProgress ({left, right, onChange }: IProps): JSX.Element {
    return (
        <div style={{display: 'flex'}}>
            <input
                type='range'
                min={0}
                max={right}
                value={left}
                onChange={ onChange }
            />
            <div>{left}/{right}</div>
        </div>
    )
}
