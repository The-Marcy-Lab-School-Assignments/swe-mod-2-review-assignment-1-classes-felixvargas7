// Problem 1: Inheritance and Polymorphism - Media Player
// Implement your MediaItem, Song, Podcast, and Audiobook classes below
class MediaItem {
    constructor(title, duration) {
        this.title = title;
        this.duration = duration;
    }
    play() {
        return `Playing: ${this.title}`;
    }
    getFormattedDuration() {
        const secs = Math.round(Number(this.duration));
        const minutes = Math.floor(secs/ 60);
        const seconds = secs % 60;
        // const formattedMinutes = minutes.toString().padStart(2, '0');
        const formattedSeconds = seconds.toString().padStart(2, '0');
        return `${minutes}:${formattedSeconds}`;
    }
}

class Song extends MediaItem {
    constructor(title, duration, artist) {
        super(title, duration);
        this.artist = artist;
    }
    play() {
        return `Playing: ${this.title} by ${this.artist}`;
    }
}

class Podcast extends MediaItem {
    constructor(title, duration, host, episodeNumber) {
        super(title, duration);
        this.host = host;
        this.episodeNumber = episodeNumber;
    }
    play() {
        return `Playing: ${this.title} with host ${this.host}, Episode ${this.episodeNumber}`;
    }
}

class Audiobook extends MediaItem {
    constructor(title, duration, author, narrator) {
        super(title, duration);
        this.author = author;
        this.narrator = narrator;
    }
    play() {
        return `Playing: ${this.title} by ${this.author}, narrated by ${this.narrator}`;
    }
}

const test = () => {

}

module.exports = { MediaItem, Song, Podcast, Audiobook };

