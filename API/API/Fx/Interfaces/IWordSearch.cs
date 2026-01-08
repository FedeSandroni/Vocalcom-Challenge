namespace API.Fx.Interfaces;

public interface IWordSearch
{
    List<WordFound> FindTopWords(List<string> matrix, List<string> words, int top);
}
