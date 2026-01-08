using API.Infrastructure;
using System.Collections.Concurrent;

namespace API.Core;

/// <summary>
/// Word search engine that finds words inside a character matrix.
/// Supported directions:
/// - Horizontal: left to right
/// - Vertical: top to bottom
/// Matching is case-insensitive.
/// </summary>
public sealed class FxWordSearch : IWordSearch
{
    /// <summary>
    /// Executes the search operation using the provided request.
    /// Returns a response containing the top results and match coordinates.
    /// </summary>
    /// <param name="request">The request containing the matrix and words to search.</param>
    /// <returns>An <see cref="IActionResult"/> containing a <see cref="WordSearchResponse"/>.</returns>
    public IActionResult Search(WordSearchRequest request)
    {
        if (request == null || request.Matrix == null || request.Words == null)
        {
            return new BadRequestObjectResult(Error.E2);
        }

        if (request.Matrix.Count == 0 || request.Matrix.Any(row => row.Length != request.Matrix.First().Length))
        {
            return new BadRequestObjectResult(Error.E3);
        }

        if (request.Words.Count == 0)
        {
            return new BadRequestObjectResult(Error.E4);
        }

        try
        {
            int cols = request.Matrix.All(row => row.Length == request.Matrix.First().Length)
                ? request.Matrix.First().Length
                : throw new InvalidOperationException("Matrix rows have inconsistent lengths.");

            List<string> distinctWords =
            [
                .. request.Words
                    .Select((string word) => (word ?? string.Empty).Trim())
                    .Where((string word) => word.Length > 0)
                    .Distinct(StringComparer.OrdinalIgnoreCase)
            ];

            List<WordFound> topResults = FindTopWords(request.Matrix, distinctWords, 10);

            WordSearchResponse response = new()
            {
                Top =
                [
                    .. topResults.Select((WordFound found) => new WordResultDto
                    {
                        Word = found.Word,
                        Count = found.Count,
                        Matches =
                        [
                            .. found.Matches.Select((Match match) => new MatchDto
                            {
                                Row = match.Row,
                                Col = match.Column,
                                Dir = match.Direction == Direction.Horizontal ? "H" : "V",
                                Length = match.Length
                            })
                        ]
                    })
                ],
                Meta = new MetaDto
                {
                    Rows = request.Matrix.Count,
                    Cols = cols,
                    DistinctWords = distinctWords.Count
                }
            };

            return new OkObjectResult(new ApiResult<WordSearchResponse>(response));
        }
        catch
        {
            return new ObjectResult(Error.E1)
            {
                StatusCode = StatusCodes.Status500InternalServerError
            };
        }
    }

    /// <summary>
    /// Finds occurrences for each word in the matrix and returns the top results.
    /// </summary>
    public List<WordFound> FindTopWords(List<string> matrix, List<string> words, int top)
    {
        try
        {
            List<WordFound> results = [];

            foreach (string word in words)
            {
                string normalizedWord = (word ?? string.Empty).Trim();

                if (normalizedWord.Length == 0)
                {
                    continue;
                }

                List<Match> matches = FindMatches(matrix, normalizedWord);

                if (matches.Count > 0)
                {
                    results.Add(new WordFound(normalizedWord, matches.Count, matches));
                }
            }

            return
            [
                .. results
                    .OrderByDescending((WordFound x) => x.Count)
                    .ThenBy((WordFound x) => x.Word, StringComparer.OrdinalIgnoreCase)
                    .Take(top)
            ];
        }
        catch
        {
            return []; //In any case where this func is called you can put an if to no process the results when is empty.
        }
    }


    #region Private Methods

    /// <summary>
    /// Finds all matches for a single word within the matrix.
    /// </summary>
    private static List<Match> FindMatches(List<string> matrix, string word)
    {
        var matches = new ConcurrentBag<Match>();
        int rows = matrix.Count;
        int columns = matrix.First().Length;
        int wordLength = word.Length;

        Parallel.For(0, rows, rowIndex =>
        {
            string currentRow = matrix[rowIndex];

            for (int columnIndex = 0; columnIndex < columns; columnIndex++)
            {
                char currentChar = currentRow[columnIndex];

                if (!AreEqualIgnoreCase(currentChar, word.First()))
                {
                    continue;
                }

                bool canMatchHorizontal = columnIndex + wordLength <= columns;
                if (canMatchHorizontal)
                {
                    bool isHorizontalMatch = MatchHorizontal(matrix, word, rowIndex, columnIndex);
                    if (isHorizontalMatch)
                    {
                        matches.Add(new Match(rowIndex, columnIndex, Direction.Horizontal, wordLength));
                    }
                }

                bool canMatchVertical = rowIndex + wordLength <= rows;
                if (canMatchVertical)
                {
                    bool isVerticalMatch = MatchVertical(matrix, word, rowIndex, columnIndex);
                    if (isVerticalMatch)
                    {
                        matches.Add(new Match(rowIndex, columnIndex, Direction.Vertical, wordLength));
                    }
                }
            }
        });

        return [.. matches.OrderBy(m => m.Row)
                          .ThenBy(m => m.Column)
                          .ThenBy(m => m.Direction)
                          .ToList()];
    }

    /// <summary>
    /// Checks if the word matches horizontally starting from the given position.
    /// </summary>
    private static bool MatchHorizontal(List<string> matrix, string word, int rowIndex, int columnStart)
    {
        if (columnStart + word.Length > matrix[rowIndex].Length)
        {
            return false;
        }

        string row = matrix[rowIndex];
        for (int i = 0; i < word.Length; i++)
        {
            char matrixChar = row[columnStart + i];
            char wordChar = word[i];

            if (!AreEqualIgnoreCase(matrixChar, wordChar))
            {
                return false;
            }
        }

        return true;
    }

    /// <summary>
    /// Checks if the word matches vertically starting from the given position.
    /// </summary>
    private static bool MatchVertical(List<string> matrix, string word, int rowStart, int columnIndex)
    {
        if (rowStart + word.Length > matrix.Count)
        {
            return false;
        }

        for (int i = 0; i < word.Length; i++)
        {
            string row = matrix[rowStart + i];
            char matrixChar = row[columnIndex];
            char wordChar = word[i];

            if (!AreEqualIgnoreCase(matrixChar, wordChar))
            {
                return false;
            }
        }

        return true;
    }

    /// <summary>
    /// Compares two characters using case-insensitive invariant comparison.
    /// </summary>
    private static bool AreEqualIgnoreCase(char left, char right)
    {
        return char.ToUpperInvariant(left) == char.ToUpperInvariant(right);
    }

    #endregion Private Methods
}
