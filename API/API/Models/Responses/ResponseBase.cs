namespace API.Models.Responses;

public class ApiResult<T>(T data) where T : class
{
    public T Data { get; set; } = data;
    
    //In a real app maybe you can have the user object how is consummed the API.
}

public class ApiError(string message, int internalCode)
{
    public string Message { get; set; } = message;
    public int InternalCode { get; set; } = internalCode;

    //Here you can have a enum(number) to represent the type (warning, error) for better UI
}
