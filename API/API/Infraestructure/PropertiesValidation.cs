using System.Collections;
using System.ComponentModel.DataAnnotations;

namespace API.PropertiesValidation;

[AttributeUsage(AttributeTargets.Property, AllowMultiple = false)]
public sealed class IsValidMatrixAttribute(int maxRows = 64, int maxCols = 64) : ValidationAttribute
{
    protected override ValidationResult? IsValid(object? value, ValidationContext validationContext)
    {
        if (value is not List<string> matrix)
        {
            return new ValidationResult("Invalid matrix.");
        }

        if (matrix.Count == 0)
        {
            return new ValidationResult("Matrix is ​​required.");
        }

        if (matrix.Count > maxRows)
        {
            return new ValidationResult($"Matrix only supports up to {maxRows} rows.");
        }

        string firstRow = matrix[0] ?? string.Empty;
        if (firstRow.Length == 0)
        {
            return new ValidationResult("The rows in the Matrix cannot be empty.");
        }

        if (firstRow.Length > maxCols)
        {
            return new ValidationResult($"Matrix only supports up to {maxCols} columns.");
        }

        int expectedCols = firstRow.Length;
        return matrix.Any(row => (row ?? string.Empty).Length != expectedCols)
            ? new ValidationResult("All rows must be the same length.")
            : ValidationResult.Success;
    }
}


[AttributeUsage(AttributeTargets.All, AllowMultiple = false)]
public class IsRequiredList(string message, int minValue = 1) : RequiredAttribute
{
    private readonly string _message = message;
    private readonly int _minValue = minValue;

    public override bool IsValid(object? value)
    {
        if (value is null)
        {
            return false;
        }

        IList list = (IList)value;
        if (list.Count < _minValue)
        {
            ErrorMessage = $"{_message} must contain at least {_minValue} item.";
            return false;
        }
        else
        {
            return true;
        }
    }
}
