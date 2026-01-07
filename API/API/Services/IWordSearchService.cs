namespace API.Services;

public interface IWordSearchService
{
    WordSearchResponse Search(WordSearchRequest request);
}
