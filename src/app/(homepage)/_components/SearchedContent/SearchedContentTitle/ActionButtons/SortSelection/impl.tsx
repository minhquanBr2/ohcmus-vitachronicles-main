'use client';
import { useHomepage } from "@contexts";
import { useEffect, useMemo, useState } from "react";
import { v4 } from "uuid";
import { Grid, GridSelected, Single, SingleSelected } from "./Icons";
import './styles.sass';
import { SortSelectionProps } from "./types";

export function SortSelection({ value, onChange }: SortSelectionProps) {
    const name = useMemo(() => v4(), []);
    const { mode } = useHomepage();
    const [localValue, setLocalValue] = useState('single');

    const singleIcon = useMemo(() => localValue === 'single' ? <SingleSelected /> : <Single />, [localValue]);

    const gridIcon = useMemo(() => localValue === 'grid' ? <GridSelected /> : <Grid />, [localValue]);

    useEffect(() => {
        if (onChange) {
            onChange(localValue);
        }
        else if (value !== undefined && value !== null) {
            setLocalValue(value);
        }
    }, [onChange, value, localValue]);

    useEffect(() => {
        // mode is not important anymore
        setLocalValue('single');
        // if (mode === 'similar') {
        //     setLocalValue('single');
        // }
    }, [mode]);
    // console.log(mode);
    return (
        <div className={`sort-selection`}>
            <label htmlFor="single">
                {singleIcon}
                <input
                    type="radio"
                    id="single"
                    value="single"
                    name={name}
                    onChange={(e) => setLocalValue(e.target.value)}
                />
            </label>
            <label htmlFor="grid" className="sort-selection__grid">
                {gridIcon}
                <input
                    type="radio"
                    id="grid"
                    value="grid"
                    name={name}
                    onChange={(e) => setLocalValue(e.target.value)}
                />
            </label>
        </div>
    )
}