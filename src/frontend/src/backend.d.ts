import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface GameState {
    coins: bigint;
    soil: bigint;
    level: bigint;
    animals: Array<string>;
    planted: boolean;
    fruits: bigint;
    water: bigint;
    points: bigint;
}
export interface backendInterface {
    loadGame(): Promise<GameState | null>;
    resetGame(): Promise<void>;
    saveGame(state: GameState): Promise<void>;
}
