namespace API.Models.Responses;
public class WordSearchResponse
{
    public List<WordResultDto> Top { get; init; } = [];
    public MetaDto Meta { get; init; } = new();
}

public class WordResultDto
{
    public string Word { get; init; } = string.Empty;
    public int Count { get; init; }
    public List<MatchDto> Matches { get; init; } = [];
}

public class MatchDto
{
    public int Row { get; init; }
    public int Col { get; init; }
    public string Dir { get; init; } = string.Empty;
    public int Length { get; init; }
}

public class MetaDto
{
    public int Rows { get; init; }
    public int Cols { get; init; }
    public int DistinctWords { get; init; }
}
