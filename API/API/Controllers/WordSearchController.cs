using API.Core;
using API.Infraestructure;

namespace API.Controllers;

[ApiController]
[Route("wordsearch")]
public class WordSearchController : MainController
{
    [HttpPost]
    public IActionResult Search([FromBody] WordSearchRequest request) => new FxWordSearch().Search(request);
}
