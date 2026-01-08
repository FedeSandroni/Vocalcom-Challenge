using System.ComponentModel.DataAnnotations;

namespace API.Models.Requests;

public class WordSearchRequest
{
    /// <summary>
    /// The character matrix where the word search will be performed.
    /// </summary>
    [IsRequiredList("Matrix", 1)]
    [IsValidMatrix(64, 64)]
    public List<string> Matrix { get; set; } = [];

    /// <summary>
    /// The list of words to search for in the matrix.
    /// </summary>
    [IsRequiredList("Words", 1)]
    [MaxLength(100, ErrorMessage = "The words list cannot contain more than 100 items.")]
    public List<string> Words { get; set; } = [];
}
