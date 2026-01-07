namespace API.Models.Requests;

public class WordSearchRequest
{
    [IsRequiredList("Matrix", 1)]
    [IsValidMatrix(64, 64)]
    public List<string> Matrix { get; set; } = [];

    [IsRequiredList("Words", 1)]
    public List<string> Words { get; set; } = [];
}
