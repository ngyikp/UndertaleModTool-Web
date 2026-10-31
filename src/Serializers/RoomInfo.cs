using System.Text.Json.Serialization;
using UndertaleModLib.Models;

namespace UndertaleModToolWASM.Serializers;

/// <summary>
/// Info about <see cref="UndertaleRoom"/>
/// Keep this in sync with <c>web/src/messages/getRoomInfoByName.ts</c>
/// </summary>
public record RoomInfo
{
    /// <summary>
    /// Index of the room in <see cref="UndertaleData"/>.
    /// </summary>
    public required int Id { get; set; }

    /// <seealso cref="UndertaleRoom.Width"/>
    public uint Width { get; set; }

    /// <seealso cref="UndertaleRoom.Height"/>
    public uint Height { get; set; }

    /// <seealso cref="UndertaleRoom.Persistent"/>
    public bool Persistent { get; set; }
}

[JsonSerializable(typeof(RoomInfo))]
internal partial class RoomInfoContext : JsonSerializerContext { }
