'use client';

export class SearchParser {
    static timeline(text: string): string[] {
        const regex = /\*(.*?)\*/g;
        const matches = [...text.matchAll(regex)];
        return matches.map(match => match[1]);
    }

    static location(text: string): string[] {
        const regex = /:([^ ]+)/g;
        const matches = [...text.matchAll(regex)];
        return matches.map(match => match[1]);
    }

    static ocr(text: string): string[] {
        const regex = /"([^"]+)"/g;
        const matches = [...text.matchAll(regex)];
        return matches.map(match => match[1]);
    }

    static concept(text: string): string[] {
        const regex = /\+(\w+)/g;
        const matches = [...text.matchAll(regex)];
        return matches.map(match => match[1]);
    }

}
