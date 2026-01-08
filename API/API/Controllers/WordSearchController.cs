namespace API.Controllers;

[ApiController]
[Route("wordsearch")]
public class WordSearchController : MainController
{
    /// <summary>
    /// Search words inside a character matrix.
    /// </summary>
    /// <remarks>
    /// Receives a matrix of letters and a list of words to search.
    /// Returns matches with coordinates and direction.
    /// </remarks>
    /// <param name="request">Word search request payload.</param>
    /// <returns>Search results including matches per word.</returns>
    [HttpPost]
    [Consumes("application/json")]
    [ProducesResponseType(typeof(WordSearchResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public IActionResult Search([FromBody] WordSearchRequest request) => new FxWordSearch().Search(request);
}
