namespace API.Core;

public enum Direction { Horizontal, Vertical }

public sealed record Match(int Row, int Col, Direction Dir, int Length);

public sealed record WordFound(string Word, int Count, List<Match> Matches);
