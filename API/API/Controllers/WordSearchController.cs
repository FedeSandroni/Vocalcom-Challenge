using API.Core;
using API.Infraestructure;

namespace API.Controllers;

[ApiController]
[Route("api/wordsearch")]
public class WordSearchController : MainController
{

    [HttpPost("search")]
    public IActionResult Search([FromBody] WordSearchRequest request) => new FxWordSearch().SearchAsync(request);
}
