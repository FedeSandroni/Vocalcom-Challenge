namespace API.Core;

public enum Direction { Horizontal, Vertical }

public sealed record Match(int Row, int Column, Direction Direction, int Length);

public sealed record WordFound(string Word, int Count, List<Match> Matches);
