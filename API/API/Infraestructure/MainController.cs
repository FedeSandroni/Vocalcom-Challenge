using Microsoft.AspNetCore.Mvc;

namespace API.Infraestructure;

[Route("[controller]")]
[ApiController]
[Produces("application/json")]
[ProducesResponseType<ApiError>(500)]
public class MainController : ControllerBase { }