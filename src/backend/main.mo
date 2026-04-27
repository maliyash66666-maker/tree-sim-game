import List "mo:core/List";

actor {
  public type GameState = {
    water : Nat;
    soil : Nat;
    points : Nat;
    fruits : Nat;
    coins : Nat;
    level : Nat;
    planted : Bool;
    animals : [Text];
  };

  var savedGame : ?GameState = null;

  public func saveGame(state : GameState) : async () {
    savedGame := ?state;
  };

  public query func loadGame() : async ?GameState {
    savedGame;
  };

  public func resetGame() : async () {
    savedGame := ?{
      water = 50;
      soil = 50;
      points = 0;
      fruits = 0;
      coins = 0;
      level = 1;
      planted = false;
      animals = ["🐦", "🐇", "🦋", "🦌"];
    };
  };
};
