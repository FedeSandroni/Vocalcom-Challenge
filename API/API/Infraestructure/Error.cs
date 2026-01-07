namespace API.Infrastructure;

/// <summary>
/// Error catalog
/// Codes are stable and should not be reused with different meanings, the internal code must be unique in all the app.
/// </summary>
public static class Error
{
    public static ApiError E1 { get; } = new ApiError("An error occurred while querying the search.", 1000);
}
