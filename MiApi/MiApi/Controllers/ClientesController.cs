using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MiApi.Data;
using MiApi.Models;

namespace MiApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ClientesController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<List<Cliente>> Listar() =>
        await db.Clientes.ToListAsync();

    [HttpGet("{id}")]
    public async Task<ActionResult<Cliente>> Obtener(int id)
    {
        var c = await db.Clientes.FindAsync(id);
        return c is null ? NotFound() : c;
    }

    [HttpPost]
    public async Task<ActionResult<Cliente>> Crear(Cliente c)
    {
        db.Clientes.Add(c);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(Obtener), new { id = c.Id }, c);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Actualizar(int id, Cliente c)
    {
        if (id != c.Id) return BadRequest();
        db.Entry(c).State = EntityState.Modified;
        await db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        var c = await db.Clientes.FindAsync(id);
        if (c is null) return NotFound();
        db.Clientes.Remove(c);
        await db.SaveChangesAsync();
        return NoContent();
    }
}