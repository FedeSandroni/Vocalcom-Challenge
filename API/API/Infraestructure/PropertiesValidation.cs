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
            return new ValidationResult("Matrix inválida.");
        }

        if (matrix.Count == 0)
        {
            return new ValidationResult("Matrix es requerida.");
        }

        if (matrix.Count > maxRows)
        {
            return new ValidationResult($"Matrix solo soporta hasta {maxRows} filas.");
        }

        string firstRow = matrix[0] ?? string.Empty;
        if (firstRow.Length == 0)
        {
            return new ValidationResult("Las filas de Matrix no pueden estar vacías.");
        }

        if (firstRow.Length > maxCols)
        {
            return new ValidationResult($"Matrix solo soporta hasta {maxCols} columnas.");
        }

        int expectedCols = firstRow.Length;
        return matrix.Any(row => (row ?? string.Empty).Length != expectedCols)
            ? new ValidationResult("Todas las filas deben tener el mismo largo.")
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
            ErrorMessage = $"{_message} deben contener al menos {_minValue} item.";
            return false;
        }
        else
        {
            return true;
        }
    }
}
