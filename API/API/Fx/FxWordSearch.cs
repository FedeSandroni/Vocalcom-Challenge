namespace API.Core;

public sealed class FxWordSearch : IWordSearch
{
    public IActionResult SearchAsync(WordSearchRequest request)
    {
        List<string> distinctWords = [.. request.Words
        .Select((string w) => (w ?? string.Empty).Trim())
        .Where((string w) => w.Length > 0)
        .Distinct(StringComparer.OrdinalIgnoreCase)];

        List<WordFound> top = FindTopWords(request.Matrix, distinctWords, 10);

        WordSearchResponse response = new()
        {
            Top = [.. top.Select((WordFound w) => new WordResultDto
            {
                Word = w.Word,
                Count = w.Count,
                Matches = [.. w.Matches.Select((Match m) => new MatchDto
                {
                    Row = m.Row,
                    Col = m.Col,
                    Dir = m.Dir == Direction.Horizontal ? "H" : "V",
                    Length = m.Length
                })]
            })],
            Meta = new MetaDto
            {
                Rows = request.Matrix.Count,
                Cols = request.Matrix[0].Length,
                DistinctWords = distinctWords.Count
            }
        };

        return new OkObjectResult(new ApiResult<WordSearchResponse>(response));
    }


    public List<WordFound> FindTopWords(List<string> matrix, List<string> words, int top)
    {
        List<WordFound> results = [];

        foreach (string word in words)
        {
            string w = (word ?? string.Empty).Trim();
            if (w.Length == 0)
            {
                continue;
            }

            List<Match> matches = FindMatches(matrix, w);
            if (matches.Count > 0)
            {
                results.Add(new WordFound(w, matches.Count, matches));
            }
        }

        return [.. results
            .OrderByDescending(x => x.Count)
            .ThenBy(x => x.Word, StringComparer.OrdinalIgnoreCase)
            .Take(top)];
    }

    private static List<Match> FindMatches(List<string> matrix, string word)
    {
        List<Match> matches = [];

        int rows = matrix.Count;
        int cols = matrix[0].Length;

        for (int r = 0; r < rows; r++)
        {
            for (int c = 0; c < cols; c++)
            {
                if (!Eq(matrix[r][c], word[0]))
                {
                    continue;
                }

                if (c + word.Length <= cols && MatchHorizontal(matrix, word, r, c))
                {
                    matches.Add(new Match(r, c, Direction.Horizontal, word.Length));
                }

                if (r + word.Length <= rows && MatchVertical(matrix, word, r, c))
                {
                    matches.Add(new Match(r, c, Direction.Vertical, word.Length));
                }
            }
        }

        return matches;
    }

    private static bool MatchHorizontal(List<string> matrix, string word, int r, int cStart)
    {
        for (int i = 0; i < word.Length; i++)
        {
            if (!Eq(matrix[r][cStart + i], word[i]))
            {
                return false;
            }

        }

        return true;
    }

    private static bool MatchVertical(List<string> matrix, string word, int rStart, int c)
    {
        for (int i = 0; i < word.Length; i++)
        {
            if (!Eq(matrix[rStart + i][c], word[i]))
            {
                return false;
            }
        }

        return true;
    }

    private static bool Eq(char a, char b) => char.ToUpperInvariant(a) == char.ToUpperInvariant(b);
}
