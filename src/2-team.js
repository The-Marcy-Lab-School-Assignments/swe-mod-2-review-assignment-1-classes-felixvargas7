// Problem 2: Composition - Team and Player
// Implement your Player and Team classes below

class Player {
    constructor(name, position, jerseyNumber) {
        this.name = name;
        this.position = position;
        this.jerseyNumber = jerseyNumber;
    }

}

class Team {
    #starters = [];
    #bench = [];
    
    constructor(name) {
        this.name = name;
    }
    getStarters() {
        return this.#starters;
    }
    getBench() {
        return this.#bench;
    }
    addBenchPlayer(player) {
        const newPlayer = player;
        this.#bench.push(newPlayer);
    }
    getPlayerCount() {
        return this.#starters.length + this.#bench.length;
    }
    moveToBench(name) {
        if (this.#bench.some((p) => p.name === name)) {
            return false;
        }
        const index = this.#starters.findIndex(p => p.name === name);
        if (index === -1) return false;

        const player = this.#starters.splice(index, 1)[0];
        this.#bench.push(player);
        return true;
    }
    moveToStarters(name) {
        if (this.#starters.some((p) => p.name === name)) {
            return false;
        }
        const index = this.#bench.findIndex((p) => p.name === name);
        if (index === -1) return false;
        
        const player = this.#bench.splice(index, 1)[0];
        this.#starters.push(player);
        return true;
    }
}

module.exports = { Player, Team };

