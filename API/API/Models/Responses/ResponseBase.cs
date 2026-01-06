namespace API.Models.Responses;

public class ApiResult<T>(T data) where T : class
{
    public T Data { get; set; } = data;}

public class ApiError(string message, int internalCode)
{
    public string Message { get; set; } = message;
    public int InternalCode { get; set; } = internalCode;
}
