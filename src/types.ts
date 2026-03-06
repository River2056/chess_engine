export type Color = "w" | "b";

export type Piece =
    | "P"
    | "N"
    | "B"
    | "R"
    | "Q"
    | "K"
    | "p"
    | "n"
    | "b"
    | "r"
    | "q"
    | "k";

export type Square = number; // 0..63 (a1=0, b1=1 ... h8=63)

export function sq(file: number, rank: number): Square {
    // :wqa
    //
}
