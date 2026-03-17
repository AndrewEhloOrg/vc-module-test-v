using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Permissions = VirtoCommerce.TestV.Core.ModuleConstants.Security.Permissions;

namespace VirtoCommerce.TestV.Web.Controllers.Api;

[Authorize]
[Route("api/test-v")]
public class TestVController : Controller
{
    // GET: api/test-v
    /// <summary>
    /// Get message
    /// </summary>
    /// <remarks>Return "Hello world!" message</remarks>
    [HttpGet]
    [Route("")]
    [Authorize(Permissions.Read)]
    public ActionResult<string> Get()
    {
        return Ok(new { result = "Hello world!" });
    }
}
