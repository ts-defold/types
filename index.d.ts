/** @noSelfInFile */
/// <reference types="@typescript-to-lua/language-extensions" />
/// <reference types="lua-types/5.1" />
/// <reference types="lua-types/special/jit-only" />

// DEFOLD. stable version 1.14.1 (ee283d4dad9fa451dd6399d83602e1dc25133681)

/**
 * Pretty printing of Lua values. This function prints Lua values
in a manner similar to +print()+, but will also recurse into tables
and pretty print them. There is a limit to how deep the function
will recurse.
 * @param __ values to print
 * @example Pretty printing a Lua table with a nested table:
```lua
local t2 = { 1, 2, 3, 4 }
local t = { key = "value", key2 = 1234, key3 = t2 }
pprint(t)
```

Resulting in the following output (note that the key order in non array
Lua tables is undefined):
```lua
{
  key3 = {
    1 = 1,
    2 = 2,
    3 = 3,
    4 = 4,
  }
  key2 = 1234,
  key = value,
}
```
 */
declare function pprint(__: any): void;
/**
 * All ids in the engine are represented as hashes, so a string needs to be hashed
before it can be compared with an id.
 * @param s string to hash
 * @returns a hashed string
 * @example To compare a message_id in an on-message callback function:
```lua
function on_message(self, message_id, message, sender)
    if message_id == hash("my_message") then
        -- Act on the message here
    end
end
```
 */
declare function hash(s: string): hash;
/**
 * Returns a hexadecimal representation of a hash value.
The returned string is always padded with leading zeros.
 * @param h hash value to get hex string for
 * @returns hex representation of the hash
 * @example ```lua
local h = hash("my_hash")
local hexstr = hash_to_hex(h)
print(hexstr) --> a2bc06d97f580aab
```
 */
declare function hash_to_hex(h: hash): string;
/**
 * A unique identifier used to reference resources, messages, properties, and other entities within the game.
 */
declare type hash = Readonly<LuaUserdata & { readonly __hash__: unique symbol; }>;
/**
 * A reference to game resources, such as game objects, components, and assets.
 */
declare type url = { socket: hash; path: hash; fragment: hash | undefined; };
/**
 * A representation of a GUI object.
 */
declare type node = Readonly<LuaUserdata & { readonly __node__: unique symbol; }>;
/**
 * A block of memory that can store binary data.
 */
declare type buffer = object;
/**
 * A data stream derived from a buffer.
 */
declare type bufferstream = LuaUserdata & number[] & object;


declare namespace missingName {
/**
 * Allocates scratch data for one generation batch.
 * @param params Generation settings and callbacks. The values are copied.
 * @param num_glyphs Maximum number of glyphs in the batch.
 * @returns Job data, or null when unsupported.
 */
export function FontGenCreateJobData(params: any, num_glyphs: any): unknown;
/**
 * Batches started with FontGenStartGlyphs cancel and wait for their own jobs.
Other batches must already have finished or been canceled by the caller.
 * @param jobdata Batch to release.
 */
export function FontGenDestroyJobData(jobdata: any): void;
/**
 * Tests whether runtime glyph generation is linked into the engine.
 * @returns True when the full font_gen library is linked.
 */
export function FontGenIsSupported(): boolean;
export namespace FontGenParams {
/**
 * Glyph insertion callback.
 */
export let m_AddGlyph: unknown;
/**
 * Generate RGB vector effect bitmaps on the CPU.
 */
export let m_BitmapEffects: unknown;
/**
 * Batch completion callback.
 */
export let m_Complete: unknown;
/**
 * Include the authored outline in the effect bitmaps.
 */
export let m_HasOutline: unknown;
/**
 * Generate the authored shadow bitmap.
 */
export let m_HasShadow: unknown;
/**
 * Cache lookup callback.
 */
export let m_IsGlyphCached: unknown;
/**
 * Non-zero when SDF output is requested.
 */
export let m_IsSdf: unknown;
/**
 * Non-zero when Vector glyph output is requested.
 */
export let m_IsVector: unknown;
/**
 * Job system used for asynchronous generation.
 */
export let m_Jobs: unknown;
/**
 * Outline width in pixels.
 */
export let m_OutlineWidth: number;
/**
 * Shadow blur spread in pixels.
 */
export let m_ShadowBlur: number;
/**
 * Glyph generation size in pixels.
 */
export let m_Size: number;
/**
 * Opaque context passed to all callbacks.
 */
export let m_UserContext: unknown;
}/**
 * Worker jobs generate glyphs without invoking callbacks. Call FontGenUpdateGlyphs
on the resource's creation thread to install the results. That update can take
over queued glyphs, including when the caller occupies the last worker. With
no workers it generates all glyphs. The job context must outlive the batch.
 * @param jobdata Fresh batch; keep alive until completion or destruction.
 * @param glyphs Input glyphs, copied during this call.
 * @param num_glyphs Number of input glyphs.
 * @returns False when runtime generation is unsupported.
 */
export function FontGenStartGlyphs(jobdata: any, glyphs: any, num_glyphs: any): boolean;
/**
 * Generates queued glyphs or consumes finished results without dispatching other
jobs or callbacks. Running jobs keep ownership until they finish. The completion
callback may destroy the batch. Calls for one batch must be serialized by its owner.
 * @param jobdata Batch to advance.
 * @param time_limit Soft time limit in microseconds; 0 processes at most one glyph.
 * @returns True once all glyphs and the completion callback have been processed.
 */
export function FontGenUpdateGlyphs(jobdata: any, time_limit: any): boolean;
}

declare namespace b2d {
export namespace aabb {
/**
 * Lower bound.
 */
export let lower: vmath.vector3;
/**
 * Upper bound.
 */
export let upper: vmath.vector3;
}export namespace chain_definition {
/**
 * Whether to enable sensor events.
 */
export let enable_sensor_events_: boolean;
/**
 * Collision filter fields to override.
 */
export let filter_: unknown;
/**
 * Segment friction.
 */
export let friction_: number;
/**
 * Whether the chain is closed.
 */
export let loop_: boolean;
/**
 * Segment material identifier.
 */
export let material_: number;
/**
 * Ghost vertex following an open chain.
 */
export let next_vertex_: vmath.vector3;
/**
 * Ghost vertex preceding an open chain.
 */
export let prev_vertex_: vmath.vector3;
/**
 * Segment restitution.
 */
export let restitution_: number;
/**
 * Chain vertices.
 */
export let vertices: unknown;
}export namespace chain_geometry {
/**
 * Whether the chain is closed.
 */
export let loop: boolean;
/**
 * Ghost vertex following an open chain.
 */
export let next_vertex_: vmath.vector3;
/**
 * Ghost vertex preceding an open chain.
 */
export let prev_vertex_: vmath.vector3;
/**
 * Number of chain segments.
 */
export let segment_count: number;
/**
 * Chain vertices.
 */
export let vertices: unknown;
}export namespace contact_data {
/**
 * Contact normal.
 */
export let normal: vmath.vector3;
/**
 * Number of manifold points.
 */
export let point_count: number;
/**
 * Contact manifold points.
 */
export let points: unknown;
/**
 * Rolling resistance impulse.
 */
export let rolling_impulse: number;
/**
 * First contact shape.
 */
export let shape_a: unknown;
/**
 * Second contact shape.
 */
export let shape_b: unknown;
}export namespace contact_point {
/**
 * Contact anchor on the first body.
 */
export let anchor_a: vmath.vector3;
/**
 * Contact anchor on the second body.
 */
export let anchor_b: vmath.vector3;
/**
 * Contact point identifier.
 */
export let id: number;
/**
 * Normal impulse.
 */
export let normal_impulse: number;
/**
 * Relative normal velocity.
 */
export let normal_velocity: number;
/**
 * Whether the point persisted from the previous step.
 */
export let persisted: boolean;
/**
 * World contact point.
 */
export let point: vmath.vector3;
/**
 * Contact separation.
 */
export let separation: number;
/**
 * Tangent impulse.
 */
export let tangent_impulse: number;
/**
 * Total normal impulse.
 */
export let total_normal_impulse: number;
}export namespace explosion_definition {
/**
 * Distance over which the impulse falls off.
 */
export let falloff: number;
/**
 * Impulse applied per unit length.
 */
export let impulse_per_length: number;
/**
 * Optional collision mask.
 */
export let mask_bits_: number;
/**
 * Explosion center.
 */
export let position: vmath.vector3;
/**
 * Explosion radius.
 */
export let radius: number;
}export namespace filter {
/**
 * Collision category bits.
 */
export let category_bits: number;
/**
 * Collision group index.
 */
export let group_index: number;
/**
 * Collision mask bits.
 */
export let mask_bits: number;
}export namespace filter_options {
/**
 * Collision category bits.
 */
export let category_bits_: number;
/**
 * Collision group index.
 */
export let group_index_: number;
/**
 * Collision mask bits.
 */
export let mask_bits_: number;
}export namespace fixture_cast_hit {
/**
 * Hit fixture.
 */
export let fixture: unknown;
/**
 * Hit fraction.
 */
export let fraction: number;
/**
 * Number of tree leaves visited by a closest query.
 */
export let leaf_visits_: number;
/**
 * Number of tree nodes visited by a closest query.
 */
export let node_visits_: number;
/**
 * Hit normal.
 */
export let normal: vmath.vector3;
/**
 * Hit point.
 */
export let point: vmath.vector3;
/**
 * Hit fixture child shape.
 */
export let shape: unknown;
}export namespace fixture_definition {
/**
 * Fixture density.
 */
export let density_: number;
/**
 * Collision filter.
 */
export let filter_: unknown;
/**
 * Fixture friction.
 */
export let friction_: number;
/**
 * Alias for `sensor`.
 */
export let is_sensor_: boolean;
/**
 * Fixture restitution.
 */
export let restitution_: number;
/**
 * Whether the fixture is a sensor.
 */
export let sensor_: boolean;
/**
 * Shape definition.
 */
export let shape: unknown;
}export namespace fixture_info {
/**
 * Owning body, when returned from a world query.
 */
export let body_: typeof b2d.body;
/**
 * Number of child shapes.
 */
export let child_count: number;
/**
 * Child-shape index, when returned from a world query.
 */
export let child_index_: number;
/**
 * Fixture density.
 */
export let density: number;
/**
 * Fixture friction.
 */
export let friction: number;
/**
 * Fixture index on the body.
 */
export let index: number;
/**
 * Fixture restitution.
 */
export let restitution: number;
/**
 * Whether the fixture is a sensor.
 */
export let sensor: boolean;
/**
 * Shape type.
 */
export let type: unknown;
}/**
 * Get the Box2D body from a collision object
 * @param url the url to the game object collision component
 */
export function get_body(url: string | hash | url): typeof b2d.body | undefined;
/**
 * Returns the id of the game object that owns the body's collision-object component.
Raises a Lua error if the body handle is invalid or its game object has been deleted.
 * @param body the Box2D body
 * @returns the game object id, or `nil` if the body has no associated game object
 * @example ```lua
local body = b2d.get_body("#collisionobject")
local id = b2d.get_gameobject_id(body)
```
 */
export function get_gameobject_id(body: typeof b2d.body): hash | undefined;
/**
 * Get the Box2D version information for the active backend.
 * @returns version information
 */
export function get_version(): unknown;
/**
 * Get the Box2D world from the current collection
 * @returns the world if successful. Otherwise `nil`.
 */
export function get_world(): typeof b2d.world | undefined;
export namespace mass_data {
/**
 * Local center of mass.
 */
export let center: vmath.vector3;
/**
 * Rotational inertia about the local origin.
 */
export let inertia: number;
/**
 * Body mass, usually in kilograms.
 */
export let mass: number;
}export namespace mover_capsule {
/**
 * First capsule center.
 */
export let center1: vmath.vector3;
/**
 * Second capsule center.
 */
export let center2: vmath.vector3;
/**
 * Capsule radius.
 */
export let radius: number;
}export namespace mover_plane {
/**
 * Whether the mover hit the plane.
 */
export let hit: boolean;
/**
 * Plane normal.
 */
export let normal: vmath.vector3;
/**
 * Plane offset.
 */
export let offset: number;
/**
 * Colliding shape.
 */
export let shape: unknown;
}export namespace query_filter {
/**
 * Optional collision category bits.
 */
export let category_bits_: number;
/**
 * Optional collision group index. Supported by the Box2D 2.x backend.
 */
export let group_index_: number;
/**
 * Optional collision mask bits.
 */
export let mask_bits_: number;
}export namespace shape_cast_hit {
/**
 * Hit fraction.
 */
export let fraction: number;
/**
 * Number of tree leaves visited by a closest query.
 */
export let leaf_visits_: number;
/**
 * Number of tree nodes visited by a closest query.
 */
export let node_visits_: number;
/**
 * Hit normal.
 */
export let normal: vmath.vector3;
/**
 * Hit point.
 */
export let point: vmath.vector3;
/**
 * Hit shape.
 */
export let shape: unknown;
}export namespace shape_cast_output {
/**
 * Hit fraction.
 */
export let fraction: number;
/**
 * Number of cast iterations.
 */
export let iterations: number;
/**
 * Hit normal.
 */
export let normal: vmath.vector3;
/**
 * Hit point.
 */
export let point: vmath.vector3;
}export namespace shape_info {
/**
 * Number of child shapes.
 */
export let child_count: number;
/**
 * Shape density.
 */
export let density: number;
/**
 * Shape friction.
 */
export let friction: number;
/**
 * Shape index on the body.
 */
export let index: number;
/**
 * Whether the shape belongs to a chain.
 */
export let is_chain_segment: boolean;
/**
 * Shape material identifier.
 */
export let material: number;
/**
 * Shape restitution.
 */
export let restitution: number;
/**
 * Whether the shape is a sensor.
 */
export let sensor: boolean;
/**
 * Shape handle.
 */
export let shape_id: typeof b2d.shape;
/**
 * Shape type.
 */
export let type: unknown;
}export namespace transform {
/**
 * World rotation angle in radians.
 */
export let angle: number;
/**
 * World position of the body origin.
 */
export let position: vmath.vector3;
}export namespace tree_stats {
/**
 * Number of tree leaves visited.
 */
export let leaf_visits: number;
/**
 * Number of tree nodes visited.
 */
export let node_visits: number;
}export namespace version_info {
/**
 * Major version number.
 */
export let major: number;
/**
 * Middle version number.
 */
export let middle: number;
/**
 * Minor version number.
 */
export let minor: number;
/**
 * Full Box2D version string.
 */
export let version: string;
}export namespace world_counters {
/**
 * Number of bodies.
 */
export let body_count: number;
/**
 * Allocated byte count.
 */
export let byte_count: number;
/**
 * Constraint graph color counts.
 */
export let color_counts: unknown;
/**
 * Number of contacts.
 */
export let contact_count: number;
/**
 * Number of islands.
 */
export let island_count: number;
/**
 * Number of joints.
 */
export let joint_count: number;
/**
 * Number of shapes.
 */
export let shape_count: number;
/**
 * Stack bytes in use.
 */
export let stack_used: number;
/**
 * Static broad-phase tree height.
 */
export let static_tree_height: number;
/**
 * Number of tasks.
 */
export let task_count: number;
/**
 * Dynamic broad-phase tree height.
 */
export let tree_height: number;
}export namespace world_profile {
/**
 * Restitution time.
 */
export let apply_restitution: number;
/**
 * Bullet processing time.
 */
export let bullets: number;
/**
 * Collision time.
 */
export let collide: number;
/**
 * Hit-event generation time.
 */
export let hit_events: number;
/**
 * Position integration time.
 */
export let integrate_positions: number;
/**
 * Velocity integration time.
 */
export let integrate_velocities: number;
/**
 * Island merge time.
 */
export let merge_islands: number;
/**
 * Pair update time.
 */
export let pairs: number;
/**
 * Constraint preparation time.
 */
export let prepare_constraints: number;
/**
 * Stage preparation time.
 */
export let prepare_stages: number;
/**
 * Tree refit time.
 */
export let refit: number;
/**
 * Impulse relaxation time.
 */
export let relax_impulses: number;
/**
 * Sensor processing time.
 */
export let sensors: number;
/**
 * Island sleeping time.
 */
export let sleep_islands: number;
/**
 * Solver time.
 */
export let solve: number;
/**
 * Constraint solver time.
 */
export let solve_constraints: number;
/**
 * Impulse solver time.
 */
export let solve_impulses: number;
/**
 * Island splitting time.
 */
export let split_islands: number;
/**
 * Total step time.
 */
export let step: number;
/**
 * Impulse storage time.
 */
export let store_impulses: number;
/**
 * Transform update time.
 */
export let transforms: number;
/**
 * Warm-start time.
 */
export let warm_start: number;
}export namespace joint {
export namespace distance_definition {
/**
 * Whether connected bodies collide.
 */
export let collide_connected_: boolean;
/**
 * Legacy spring damping-ratio alias.
 */
export let damping_: number;
/**
 * Spring damping ratio.
 */
export let damping_ratio_: number;
/**
 * Whether length limits are enabled.
 */
export let enable_limit_: boolean;
/**
 * Whether the motor is enabled.
 */
export let enable_motor_: boolean;
/**
 * Whether the spring is enabled.
 */
export let enable_spring_: boolean;
/**
 * Legacy spring frequency alias.
 */
export let frequency_: number;
/**
 * Spring frequency in hertz.
 */
export let hertz_: number;
/**
 * Rest length.
 */
export let length_: number;
/**
 * Local anchor on the first body.
 */
export let local_anchor_a_: vmath.vector3;
/**
 * Local anchor on the second body.
 */
export let local_anchor_b_: vmath.vector3;
/**
 * Maximum length.
 */
export let max_length_: number;
/**
 * Maximum motor force.
 */
export let max_motor_force_: number;
/**
 * Minimum length.
 */
export let min_length_: number;
/**
 * Motor speed.
 */
export let motor_speed_: number;
}export namespace friction_definition {
/**
 * Whether connected bodies collide.
 */
export let collide_connected_: boolean;
/**
 * Local anchor on the first body.
 */
export let local_anchor_a_: vmath.vector3;
/**
 * Local anchor on the second body.
 */
export let local_anchor_b_: vmath.vector3;
/**
 * Maximum friction force.
 */
export let max_force_: number;
/**
 * Maximum friction torque.
 */
export let max_torque_: number;
}export namespace gear_definition {
/**
 * Whether connected bodies collide.
 */
export let collide_connected_: boolean;
/**
 * Gear ratio.
 */
export let ratio_: number;
}export namespace motor_definition {
/**
 * Angular target offset.
 */
export let angular_offset_: number;
/**
 * Whether connected bodies collide.
 */
export let collide_connected_: boolean;
/**
 * Position correction factor.
 */
export let correction_factor_: number;
/**
 * Linear target offset.
 */
export let linear_offset_: vmath.vector3;
/**
 * Maximum motor force.
 */
export let max_force_: number;
/**
 * Maximum motor torque.
 */
export let max_torque_: number;
}export namespace mouse_definition {
/**
 * Whether connected bodies collide.
 */
export let collide_connected_: boolean;
/**
 * Legacy spring damping-ratio alias.
 */
export let damping_: number;
/**
 * Spring damping ratio.
 */
export let damping_ratio_: number;
/**
 * Legacy spring frequency alias.
 */
export let frequency_: number;
/**
 * Spring frequency in hertz.
 */
export let hertz_: number;
/**
 * Maximum force.
 */
export let max_force_: number;
/**
 * Target position.
 */
export let target_: vmath.vector3;
}export namespace prismatic_definition {
/**
 * Whether connected bodies collide.
 */
export let collide_connected_: boolean;
/**
 * Legacy spring damping-ratio alias.
 */
export let damping_: number;
/**
 * Spring damping ratio.
 */
export let damping_ratio_: number;
/**
 * Whether translation limits are enabled.
 */
export let enable_limit_: boolean;
/**
 * Whether the motor is enabled.
 */
export let enable_motor_: boolean;
/**
 * Whether the spring is enabled.
 */
export let enable_spring_: boolean;
/**
 * Legacy spring frequency alias.
 */
export let frequency_: number;
/**
 * Spring frequency in hertz.
 */
export let hertz_: number;
/**
 * Local anchor on the first body.
 */
export let local_anchor_a_: vmath.vector3;
/**
 * Local anchor on the second body.
 */
export let local_anchor_b_: vmath.vector3;
/**
 * Local translation axis on the first body.
 */
export let local_axis_a_: vmath.vector3;
/**
 * Lower translation limit.
 */
export let lower_translation_: number;
/**
 * Maximum motor force.
 */
export let max_motor_force_: number;
/**
 * Motor speed.
 */
export let motor_speed_: number;
/**
 * Reference angle.
 */
export let reference_angle_: number;
/**
 * Upper translation limit.
 */
export let upper_translation_: number;
}export namespace pulley_definition {
/**
 * Whether connected bodies collide.
 */
export let collide_connected_: boolean;
/**
 * First ground anchor.
 */
export let ground_anchor_a_: vmath.vector3;
/**
 * Second ground anchor.
 */
export let ground_anchor_b_: vmath.vector3;
/**
 * First segment length.
 */
export let length_a_: number;
/**
 * Second segment length.
 */
export let length_b_: number;
/**
 * Local anchor on the first body.
 */
export let local_anchor_a_: vmath.vector3;
/**
 * Local anchor on the second body.
 */
export let local_anchor_b_: vmath.vector3;
/**
 * Pulley ratio.
 */
export let ratio_: number;
}export namespace revolute_definition {
/**
 * Whether connected bodies collide.
 */
export let collide_connected_: boolean;
/**
 * Legacy spring damping-ratio alias.
 */
export let damping_: number;
/**
 * Spring damping ratio.
 */
export let damping_ratio_: number;
/**
 * Whether angular limits are enabled.
 */
export let enable_limit_: boolean;
/**
 * Whether the motor is enabled.
 */
export let enable_motor_: boolean;
/**
 * Whether the spring is enabled.
 */
export let enable_spring_: boolean;
/**
 * Legacy spring frequency alias.
 */
export let frequency_: number;
/**
 * Spring frequency in hertz.
 */
export let hertz_: number;
/**
 * Local anchor on the first body.
 */
export let local_anchor_a_: vmath.vector3;
/**
 * Local anchor on the second body.
 */
export let local_anchor_b_: vmath.vector3;
/**
 * Lower angular limit.
 */
export let lower_angle_: number;
/**
 * Maximum motor torque.
 */
export let max_motor_torque_: number;
/**
 * Motor speed.
 */
export let motor_speed_: number;
/**
 * Reference angle.
 */
export let reference_angle_: number;
/**
 * Upper angular limit.
 */
export let upper_angle_: number;
}export namespace rope_definition {
/**
 * Whether connected bodies collide.
 */
export let collide_connected_: boolean;
/**
 * Local anchor on the first body.
 */
export let local_anchor_a_: vmath.vector3;
/**
 * Local anchor on the second body.
 */
export let local_anchor_b_: vmath.vector3;
/**
 * Maximum rope length.
 */
export let max_length_: number;
}export namespace weld_definition {
/**
 * Angular damping ratio.
 */
export let angular_damping_ratio_: number;
/**
 * Angular spring frequency in hertz.
 */
export let angular_hertz_: number;
/**
 * Whether connected bodies collide.
 */
export let collide_connected_: boolean;
/**
 * Legacy spring damping-ratio alias.
 */
export let damping_: number;
/**
 * Legacy spring damping ratio.
 */
export let damping_ratio_: number;
/**
 * Legacy spring frequency.
 */
export let frequency_: number;
/**
 * Legacy spring frequency in hertz.
 */
export let hertz_: number;
/**
 * Linear damping ratio.
 */
export let linear_damping_ratio_: number;
/**
 * Linear spring frequency in hertz.
 */
export let linear_hertz_: number;
/**
 * Local anchor on the first body.
 */
export let local_anchor_a_: vmath.vector3;
/**
 * Local anchor on the second body.
 */
export let local_anchor_b_: vmath.vector3;
/**
 * Reference angle.
 */
export let reference_angle_: number;
}export namespace wheel_definition {
/**
 * Whether connected bodies collide.
 */
export let collide_connected_: boolean;
/**
 * Legacy spring damping-ratio alias.
 */
export let damping_: number;
/**
 * Spring damping ratio.
 */
export let damping_ratio_: number;
/**
 * Whether translation limits are enabled.
 */
export let enable_limit_: boolean;
/**
 * Whether the motor is enabled.
 */
export let enable_motor_: boolean;
/**
 * Whether the spring is enabled.
 */
export let enable_spring_: boolean;
/**
 * Legacy spring frequency alias.
 */
export let frequency_: number;
/**
 * Spring frequency in hertz.
 */
export let hertz_: number;
/**
 * Local anchor on the first body.
 */
export let local_anchor_a_: vmath.vector3;
/**
 * Local anchor on the second body.
 */
export let local_anchor_b_: vmath.vector3;
/**
 * Local suspension axis on the first body.
 */
export let local_axis_a_: vmath.vector3;
/**
 * Lower translation limit.
 */
export let lower_translation_: number;
/**
 * Maximum motor torque.
 */
export let max_motor_torque_: number;
/**
 * Motor speed.
 */
export let motor_speed_: number;
/**
 * Upper translation limit.
 */
export let upper_translation_: number;
}}
}

declare namespace b2d {
/**
 * Should this body be treated like a bullet for continuous collision detection?
 * @param body body
 * @param enable if true, the body will be in bullet mode
 */
export function body_set_bullet(body: typeof b2d.body, enable: boolean): void;
export namespace body {
export namespace B2 {
export namespace body {
/**
 * Dynamic body
 */
export const B2_DYNAMIC_BODY: unknown;
/**
 * Kinematic body
 */
export const B2_KINEMATIC_BODY: unknown;
/**
 * Static (immovable) body
 */
export const B2_STATIC_BODY: unknown;
}
}/**
 * Apply an angular impulse.
 * @param body body
 * @param impulse impulse the angular impulse in units of kgmm/s
 */
export function apply_angular_impulse(body: typeof b2d.body, impulse: number): void;
/**
 * Apply a force at a world point. If the force is not
applied at the center of mass, it will generate a torque and
affect the angular velocity. This wakes up the body.
 * @param body body
 * @param force the world force vector, usually in Newtons (N).
 * @param point the world position of the point of application.
 */
export function apply_force(body: typeof b2d.body, force: vmath.vector3, point: vmath.vector3): void;
/**
 * Apply a force to the center of mass. This wakes up the body.
 * @param body body
 * @param force the world force vector, usually in Newtons (N).
 */
export function apply_force_to_center(body: typeof b2d.body, force: vmath.vector3): void;
/**
 * Apply an impulse at a point. This immediately modifies the velocity.
It also modifies the angular velocity if the point of application
is not at the center of mass. This wakes up the body.
 * @param body body
 * @param impulse the world impulse vector, usually in N-seconds or kg-m/s.
 * @param point the world position of the point of application.
 */
export function apply_linear_impulse(body: typeof b2d.body, impulse: vmath.vector3, point: vmath.vector3): void;
/**
 * Apply a linear impulse to the center of mass.
 * @param body body
 * @param impulse world impulse vector
 */
export function apply_linear_impulse_to_center(body: typeof b2d.body, impulse: vmath.vector3): void;
/**
 * Apply a torque. This affects the angular velocity
without affecting the linear velocity of the center of mass.
This wakes up the body.
 * @param body body
 * @param torque torque about the z-axis (out of the screen), usually in N-m.
 */
export function apply_torque(body: typeof b2d.body, torque: number): void;
/**
 * Compute the world AABB of all body shapes.
 * @param body body
 * @returns body bounds
 */
export function compute_aabb(body: typeof b2d.body): unknown;
/**
 * Chains are one-sided connected segments with optional ghost vertices at
the ends of open chains. Ghost vertices are creation-time chain data only and
cannot be added to arbitrary shapes, bodies, or joints after creation.
 * @param body body
 * @param definition the chain definition
 * @returns created chain handle & created chain segments
 * @example ```lua
local chain, segments = b2d.body.create_chain(body, {
    vertices = {
        vmath.vector3(-64, 0, 0),
        vmath.vector3(0, 16, 0),
        vmath.vector3(64, 0, 0),
    },
    prev_vertex = vmath.vector3(-96, 0, 0),
    next_vertex = vmath.vector3(96, 0, 0),
    friction = 0.6,
})
```
 */
export function create_chain(body: typeof b2d.body, definition: any): LuaMultiReturn<[typeof b2d.chain, unknown]>;
/**
 * Creates a fixture from a shape and attach it to this body.
This is a convenience function. Use b2FixtureDef if you need to set parameters
like friction, restitution, user data, or filtering.
If the density is non-zero, this function automatically updates the mass of the body.
 * @param body body
 * @param shape the shape to be cloned.
 * @param density the shape density (set to zero for static bodies).
 */
export function create_fixture(body: typeof b2d.body, shape: typeof b2d.shape, density: number): void;
/**
 * Creates a fixture and attach it to this body. Use this function if you need
to set some fixture parameters, like friction. Otherwise you can create the
fixture directly from a shape.
If the density is non-zero, this function automatically updates the mass of the body.
Contacts are not created until the next time step.
 * @param body body
 * @param definition fixture definition
 * @returns fixture information
 * @example ```lua
local body = b2d.get_body("#collisionobject")

local triangle = b2d.body.create_fixture(body, {
    density = 1.0,
    friction = 0.3,
    shape = {
        type = b2d.shape.SHAPE_TYPE_POLYGON,
        vertices = {
            vmath.vector3(-16, -16, 0),
            vmath.vector3( 16, -16, 0),
            vmath.vector3(  0,  16, 0),
        },
    },
})
```
 */
export function create_fixture(body: typeof b2d.body, definition: any): unknown;
/**
 * Creates a shape and attaches it to this body.
If the density is non-zero, this function automatically updates the mass of the body.
Contacts are not created until the next time step.
 * @param body body
 * @param definition the shape definition.
 */
export function create_shape(body: typeof b2d.body, definition: any): void;
/**
 * Destroy a fixture from a body.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 */
export function destroy_fixture(body: typeof b2d.body, fixture_index: number): void;
/**
 * Destroy a shape. This removes the shape from the broad-phase and
destroys all contacts associated with this shape. This will
automatically adjust the mass of the body if the body is dynamic and the
shape has positive density.
All shapes attached to a body are implicitly destroyed when the body is destroyed.
 * @param body body
 * @param shape_index 1-based shape index from `b2d.body.get_shapes`
 */
export function destroy_shape(body: typeof b2d.body, shape_index: number): void;
/**
 * Print the body representation to the log output
 * @param body body
 */
export function dump(body: typeof b2d.body): void;
/**
 * Enable or disable contact events on all body shapes.
 * @param body body
 * @param enable true to enable contact events
 */
export function enable_contact_events(body: typeof b2d.body, enable: boolean): void;
/**
 * Enable or disable hit events on all body shapes.
 * @param body body
 * @param enable true to enable hit events
 */
export function enable_hit_events(body: typeof b2d.body, enable: boolean): void;
/**
 * You can disable sleeping on this body. If you disable sleeping, the body will be woken.
 * @param body body
 * @param enable if false, the body will never sleep, and consume more CPU
 */
export function enable_sleep(body: typeof b2d.body, enable: boolean): void;
/**
 * Get the angle in radians.
 * @param body body
 * @returns the current world rotation angle in radians.
 */
export function get_angle(body: typeof b2d.body): number;
/**
 * Get the angular damping of the body.
 * @param body body
 * @returns the damping
 */
export function get_angular_damping(body: typeof b2d.body): number;
/**
 * Get the angular velocity.
 * @param body body
 * @returns the angular velocity in radians/second.
 */
export function get_angular_velocity(body: typeof b2d.body): number;
/**
 * Get touching contact data for a body.
 * @param body body
 * @returns array of contact tables
 */
export function get_contact_data(body: typeof b2d.body): unknown;
/**
 * Get the fixtures attached to this body.
 * @param body body
 * @returns the attached fixtures
 */
export function get_fixtures(body: typeof b2d.body): unknown;
/**
 * Get the total force currently applied on this object
 * @param body body
 */
export function get_force(body: typeof b2d.body): vmath.vector3;
/**
 * Get the gravity scale of the body.
 * @param body body
 * @returns the scale
 */
export function get_gravity_scale(body: typeof b2d.body): number;
/**
 * Get the rotational inertia of the body about the local origin.
 * @param body body
 * @returns the rotational inertia, usually in kg-m^2.
 */
export function get_inertia(body: typeof b2d.body): number;
/**
 * Get the joints attached to this body.
 * @param body body
 * @returns joint handles created by b2d.joint
 */
export function get_joints(body: typeof b2d.body): unknown;
/**
 * Get the linear damping of the body.
 * @param body body
 * @returns the damping
 */
export function get_linear_damping(body: typeof b2d.body): number;
/**
 * Get the linear velocity of the center of mass.
 * @param body body
 * @returns the linear velocity of the center of mass.
 */
export function get_linear_velocity(body: typeof b2d.body): vmath.vector3;
/**
 * Get the world velocity of a local point.
 * @param body body
 * @param local_point a point in local coordinates.
 * @returns the world velocity of a point.
 */
export function get_linear_velocity_from_local_point(body: typeof b2d.body, local_point: vmath.vector3): vmath.vector3;
/**
 * Get the world linear velocity of a world point attached to this body.
 * @param body body
 * @param world_point a point in world coordinates.
 * @returns the world velocity of a point.
 */
export function get_linear_velocity_from_world_point(body: typeof b2d.body, world_point: vmath.vector3): vmath.vector3;
/**
 * Get the local position of the center of mass.
 * @param body body
 * @returns Get the local position of the center of mass.
 */
export function get_local_center(body: typeof b2d.body): vmath.vector3;
/**
 * Get the local position of the center of mass.
 * @param body body
 * @returns Get the local position of the center of mass.
 */
export function get_local_center_of_mass(body: typeof b2d.body): vmath.vector3;
/**
 * Gets a local point relative to the body's origin given a world point.
 * @param body body
 * @param world_point a point in world coordinates.
 * @returns the corresponding local point relative to the body's origin.
 */
export function get_local_point(body: typeof b2d.body, world_point: vmath.vector3): vmath.vector3;
/**
 * Gets a local vector given a world vector.
 * @param body body
 * @param world_vector a vector in world coordinates.
 * @returns the corresponding local vector.
 */
export function get_local_vector(body: typeof b2d.body, world_vector: vmath.vector3): vmath.vector3;
/**
 * Get the total mass of the body.
 * @param body body
 * @returns the mass, usually in kilograms (kg).
 */
export function get_mass(body: typeof b2d.body): number;
/**
 * Get the mass data of the body.
 * @param body body
 * @returns the mass data
 */
export function get_mass_data(body: typeof b2d.body): unknown;
/**
 * Get the body name.
 * @param body body
 * @returns body name, or `nil` if no name is set
 */
export function get_name(body: typeof b2d.body): string | undefined;
/**
 * Get the next body in the world's body list.
 * @param body body
 * @returns the next body, or `nil` if this is the last body
 */
export function get_next(body: typeof b2d.body): typeof b2d.body | undefined;
/**
 * Get the world body origin position.
 * @param body body
 * @returns the world position of the body's origin.
 */
export function get_position(body: typeof b2d.body): vmath.vector3;
/**
 * Get the rotational inertia of the body about the local origin.
 * @param body body
 * @returns the rotational inertia, usually in kg-m^2.
 */
export function get_rotational_inertia(body: typeof b2d.body): number;
/**
 * Get the list of all shapes attached to this body.
 * @param body body
 * @returns attached shapes
 */
export function get_shapes(body: typeof b2d.body): unknown;
/**
 * Get the sleep velocity threshold.
 * @param body body
 * @returns velocity threshold in Defold units per second
 */
export function get_sleep_threshold(body: typeof b2d.body): number;
/**
 * Get the body transform for the body's origin.
 * @param body body
 * @returns the body transform
 */
export function get_transform(body: typeof b2d.body): unknown;
/**
 * Get the type of this body.
 * @param body body
 * @returns the body type
 */
export function get_type(body: typeof b2d.body): unknown;
/**
 * Get the user data pointer that was provided in the body definition.
 * @param body body
 * @returns the game object id this body is connected to
 */
export function get_user_data(body: typeof b2d.body): hash;
/**
 * Get the parent world of this body.
 * @param body body
 */
export function get_world(body: typeof b2d.body): typeof b2d.world;
/**
 * Get the world position of the center of mass.
 * @param body body
 * @returns Get the world position of the center of mass.
 */
export function get_world_center(body: typeof b2d.body): vmath.vector3;
/**
 * Get the world position of the center of mass.
 * @param body body
 * @returns Get the world position of the center of mass.
 */
export function get_world_center_of_mass(body: typeof b2d.body): vmath.vector3;
/**
 * Get the world coordinates of a point given the local coordinates.
 * @param body body
 * @param local_vector localPoint a point on the body measured relative the the body's origin.
 * @returns the same point expressed in world coordinates.
 */
export function get_world_point(body: typeof b2d.body, local_vector: vmath.vector3): vmath.vector3;
/**
 * Get the world coordinates of a vector given the local coordinates.
 * @param body body
 * @param local_vector a vector fixed in the body.
 * @returns the same vector expressed in world coordinates.
 */
export function get_world_vector(body: typeof b2d.body, local_vector: vmath.vector3): vmath.vector3;
/**
 * Get the active state of the body.
 * @param body body
 * @returns is the body active
 */
export function is_active(body: typeof b2d.body): boolean;
/**
 * Get the sleeping state of this body.
 * @param body body
 * @returns true if the body is awake, false if it's sleeping.
 */
export function is_awake(body: typeof b2d.body): boolean;
/**
 * Is this body in bullet mode
 * @param body body
 * @returns true if the body is in bullet mode
 */
export function is_bullet(body: typeof b2d.body): boolean;
/**
 * Does this body have fixed rotation?
 * @param body body
 * @returns is the rotation fixed
 */
export function is_fixed_rotation(body: typeof b2d.body): boolean;
/**
 * Is this body allowed to sleep
 * @param body body
 * @returns true if the body is allowed to sleep
 */
export function is_sleeping_allowed(body: typeof b2d.body): boolean;
/**
 * Is this body allowed to sleep
 * @param body body
 * @returns true if the body is allowed to sleep
 */
export function is_sleeping_enabled(body: typeof b2d.body): boolean;
/**
 * Validate a body handle.
 * @param body body
 * @returns true if the body handle still refers to a live Box2D body
 */
export function is_valid(body: typeof b2d.body): boolean;
/**
 * This resets the mass properties to the sum of the mass properties of the fixtures.
This normally does not need to be called unless you called SetMassData to override
 * @param body body
 */
export function reset_mass_data(body: typeof b2d.body): void;
/**
 * Set the active state of the body. An inactive body is not
simulated and cannot be collided with or woken up.
If you pass a flag of true, all fixtures will be added to the
broad-phase.
If you pass a flag of false, all fixtures will be removed from
the broad-phase and all contacts will be destroyed.
Fixtures and joints are otherwise unaffected. You may continue
to create/destroy fixtures and joints on inactive bodies.
Fixtures on an inactive body are implicitly inactive and will
not participate in collisions, ray-casts, or queries.
Joints connected to an inactive body are implicitly inactive.
An inactive body is still owned by a b2World object and remains
in the body list.
 * @param body body
 * @param enable true if the body should be active
 */
export function set_active(body: typeof b2d.body, enable: boolean): void;
/**
 * Set the angular damping of the body.
 * @param body body
 * @param damping the damping
 */
export function set_angular_damping(body: typeof b2d.body, damping: number): void;
/**
 * Set the angular velocity.
 * @param body body
 * @param omega the new angular velocity in radians/second.
 */
export function set_angular_velocity(body: typeof b2d.body, omega: number): void;
/**
 * Set the sleep state of the body. A sleeping body has very low CPU cost.
 * @param body body
 * @param enable flag set to false to put body to sleep, true to wake it.
 */
export function set_awake(body: typeof b2d.body, enable: boolean): void;
/**
 * Set this body to have fixed rotation. This causes the mass to be reset.
 * @param body body
 * @param enable true if the rotation should be fixed
 */
export function set_fixed_rotation(body: typeof b2d.body, enable: boolean): void;
/**
 * Set the gravity scale of the body.
 * @param body body
 * @param scale the scale
 */
export function set_gravity_scale(body: typeof b2d.body, scale: number): void;
/**
 * Set the linear damping of the body.
 * @param body body
 * @param damping the damping
 */
export function set_linear_damping(body: typeof b2d.body, damping: number): void;
/**
 * Set the linear velocity of the center of mass.
 * @param body body
 * @param velocity the new linear velocity of the center of mass.
 */
export function set_linear_velocity(body: typeof b2d.body, velocity: vmath.vector3): void;
/**
 * Set the mass properties to override the mass properties of the fixtures.
 * @param body body
 * @param data the mass data
 */
export function set_mass_data(body: typeof b2d.body, data: any): void;
/**
 * Set the body name.
 * @param body body
 * @param name body name
 */
export function set_name(body: typeof b2d.body, name: string): void;
/**
 * Set the sleep velocity threshold.
 * @param body body
 * @param threshold velocity threshold in Defold units per second
 */
export function set_sleep_threshold(body: typeof b2d.body, threshold: number): void;
/**
 * You can disable sleeping on this body. If you disable sleeping, the body will be woken.
 * @param body body
 * @param enable if false, the body will never sleep, and consume more CPU
 */
export function set_sleeping_allowed(body: typeof b2d.body, enable: boolean): void;
/**
 * Set velocity to reach a target transform.
 * @param body body
 * @param position target world position
 * @param angle target world angle in radians
 * @param time_step time step used to compute velocity
 */
export function set_target_transform(body: typeof b2d.body, position: vmath.vector3, angle: number, time_step: number): void;
/**
 * Set the position of the body's origin and rotation.
This breaks any contacts and wakes the other bodies.
Manipulating a body's transform may cause non-physical behavior.
 * @param body body
 * @param position the world position of the body's local origin.
 * @param angle the world position of the body's local origin.
 */
export function set_transform(body: typeof b2d.body, position: vmath.vector3, angle: number): void;
/**
 * Set the type of this body. This may alter the mass and velocity.
 * @param body body
 * @param type the body type
 */
export function set_type(body: typeof b2d.body, type: any): void;
/**
 * Set the user data. Use this to store your application specific data.
 * @param body body
 * @param id the game object id
 */
export function set_user_data(body: typeof b2d.body, id: hash): void;
}
}

declare namespace b2d {
export namespace chain {
/**
 * Destroying a chain removes all segment shapes owned by the chain. Destroying
any segment shape through `b2d.body.destroy_shape` also destroys its parent chain.
 * @param chain chain
 */
export function destroy(chain: typeof b2d.chain): void;
/**
 * Returns `nil` if the shape is not a chain segment.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns parent chain, or `nil` if the shape is not a chain segment
 */
export function from_shape(shape_id: typeof b2d.shape): typeof b2d.chain | undefined;
/**
 * Get chain friction.
 * @param chain chain
 * @returns chain friction
 */
export function get_friction(chain: typeof b2d.chain): number;
/**
 * Get the chain geometry.
 * @param chain chain
 * @returns chain geometry
 */
export function get_geometry(chain: typeof b2d.chain): unknown;
/**
 * Get chain material id.
 * @param chain chain
 * @returns chain material id
 */
export function get_material(chain: typeof b2d.chain): number;
/**
 * Get chain restitution.
 * @param chain chain
 * @returns chain restitution
 */
export function get_restitution(chain: typeof b2d.chain): number;
/**
 * Get the number of segment shapes in a chain.
 * @param chain chain
 * @returns segment count
 */
export function get_segment_count(chain: typeof b2d.chain): number;
/**
 * Get the segment shapes owned by a chain.
 * @param chain chain
 * @returns chain segment shapes
 */
export function get_segments(chain: typeof b2d.chain): unknown;
/**
 * Get the world owning a chain.
 * @param chain chain
 * @returns owning world
 */
export function get_world(chain: typeof b2d.chain): typeof b2d.world;
/**
 * Validate a chain handle.
 * @param chain chain
 * @returns true if the chain handle still refers to a live Box2D chain
 */
export function is_valid(chain: typeof b2d.chain): boolean;
/**
 * Set chain friction.
 * @param chain chain
 * @param friction chain friction
 */
export function set_friction(chain: typeof b2d.chain, friction: number): void;
/**
 * Set chain material id.
 * @param chain chain
 * @param material chain material id
 */
export function set_material(chain: typeof b2d.chain, material: number): void;
/**
 * Set chain restitution.
 * @param chain chain
 * @param restitution chain restitution
 */
export function set_restitution(chain: typeof b2d.chain, restitution: number): void;
}
}

declare namespace b2d {
export namespace fixture {
/**
 * Get fixture AABB for a child shape.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 * @param child_index 1-based child shape index
 * @returns the fixture AABB
 */
export function get_aabb(body: typeof b2d.body, fixture_index: number, child_index: number): unknown;
/**
 * Get fixture density.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 * @returns density in kg/m^2
 */
export function get_density(body: typeof b2d.body, fixture_index: number): number;
/**
 * Get fixture filter data for a child shape.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 * @param child_index 1-based child shape index
 * @returns the filter data
 */
export function get_filter_data(body: typeof b2d.body, fixture_index: number, child_index: number): unknown;
/**
 * Get fixture friction.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 */
export function get_friction(body: typeof b2d.body, fixture_index: number): number;
/**
 * Get fixture restitution.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 */
export function get_restitution(body: typeof b2d.body, fixture_index: number): number;
/**
 * Get the fixture shape as a functional shape table.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 * @returns the shape definition, suitable for reuse in b2d.body.create_fixture
 */
export function get_shape(body: typeof b2d.body, fixture_index: number): unknown;
/**
 * Get the fixture type.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 */
export function get_type(body: typeof b2d.body, fixture_index: number): unknown;
/**
 * Check if a fixture is a sensor.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 */
export function is_sensor(body: typeof b2d.body, fixture_index: number): boolean;
/**
 * Refilter a fixture.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 * @param touch_proxies if true, touch broad-phase proxies
 */
export function refilter(body: typeof b2d.body, fixture_index: number, touch_proxies: boolean): void;
/**
 * Set fixture density.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 * @param density density in kg/m^2
 * @param update_mass if true, reset body mass data after the change
 */
export function set_density(body: typeof b2d.body, fixture_index: number, density: number, update_mass: boolean): void;
/**
 * Set fixture filter data for a child shape.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 * @param child_index 1-based child shape index
 * @param filter the filter data
 */
export function set_filter_data(body: typeof b2d.body, fixture_index: number, child_index: number, filter: any): void;
/**
 * Set fixture friction.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 * @param friction
 */
export function set_friction(body: typeof b2d.body, fixture_index: number, friction: number): void;
/**
 * Set fixture restitution.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 * @param restitution
 */
export function set_restitution(body: typeof b2d.body, fixture_index: number, restitution: number): void;
/**
 * Set sensor mode for a fixture.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 * @param enabled
 */
export function set_sensor(body: typeof b2d.body, fixture_index: number, enabled: boolean): void;
/**
 * This updates the existing Box2D v2 shape using the same table format as
b2d.body.create_fixture and b2d.fixture.get_shape.
The shape type must match the current fixture shape type. Polygon updates must
keep the same vertex count. Chain shape geometry cannot be updated in-place.
The body mass is not updated unless `update_mass` is true.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 * @param shape the shape definition
 * @param update_mass if true, reset body mass data after the change
 * @example ```lua
local body = b2d.get_body("#collisionobject")

-- Move a circle shape relative to the body origin.
local circle = b2d.fixture.get_shape(body, 1)
circle.center = vmath.vector3(24, 0, 0)
b2d.fixture.set_shape(body, 1, circle, true)

-- Replace an edge shape's local endpoints.
b2d.fixture.set_shape(body, 2, {
    type = b2d.shape.SHAPE_TYPE_EDGE,
    v1 = vmath.vector3(-32, 0, 0),
    v2 = vmath.vector3( 32, 0, 0),
})

-- Update a box shape using the polygon box convenience format.
-- The existing polygon must already have four vertices.
b2d.fixture.set_shape(body, 3, {
    type = b2d.shape.SHAPE_TYPE_BOX,
    hx = 16,
    hy = 8,
    center = vmath.vector3(0, 20, 0),
    angle = math.rad(30),
}, true)
```
 */
export function set_shape(body: typeof b2d.body, fixture_index: number, shape: any, update_mass: boolean): void;
/**
 * Test a point against a fixture.
 * @param body body
 * @param fixture_index 1-based fixture index from b2d.body.get_fixtures
 * @param point point in world coordinates
 */
export function test_point(body: typeof b2d.body, fixture_index: number, point: vmath.vector3): boolean;
}
}

declare namespace b2d {
/**
 * Alias for `b2d.joint.get_damping_ratio`.
 * @param joint distance, mouse, weld, or wheel joint
 * @returns damping ratio
 */
export function joint_get_spring_damping_ratio(joint: typeof b2d.joint): number;
export namespace joint {
export namespace JOINT_TYPE {
export namespace joint {
/**
 * Distance joint type.
 */
export const JOINT_TYPE_DISTANCE: unknown;
/**
 * Filter joint type.
 */
export const JOINT_TYPE_FILTER: unknown;
/**
 * Friction joint type.
 */
export const JOINT_TYPE_FRICTION: unknown;
/**
 * Gear joint type.
 */
export const JOINT_TYPE_GEAR: unknown;
/**
 * Motor joint type.
 */
export const JOINT_TYPE_MOTOR: unknown;
/**
 * Mouse joint type.
 */
export const JOINT_TYPE_MOUSE: unknown;
/**
 * Prismatic joint type.
 */
export const JOINT_TYPE_PRISMATIC: unknown;
/**
 * Pulley joint type.
 */
export const JOINT_TYPE_PULLEY: unknown;
/**
 * Revolute joint type.
 */
export const JOINT_TYPE_REVOLUTE: unknown;
/**
 * Rope joint type.
 */
export const JOINT_TYPE_ROPE: unknown;
/**
 * Unknown joint type.
 */
export const JOINT_TYPE_UNKNOWN: unknown;
/**
 * Weld joint type.
 */
export const JOINT_TYPE_WELD: unknown;
/**
 * Wheel joint type.
 */
export const JOINT_TYPE_WHEEL: unknown;
}
}export namespace LIMIT_STATE {
export namespace joint {
/**
 * At lower limit state.
 */
export const LIMIT_STATE_AT_LOWER: unknown;
/**
 * At upper limit state.
 */
export const LIMIT_STATE_AT_UPPER: unknown;
/**
 * Equal limits state.
 */
export const LIMIT_STATE_EQUAL: unknown;
/**
 * Inactive limit state.
 */
export const LIMIT_STATE_INACTIVE: unknown;
}
}/**
 * Create a distance joint.
 * @param body_a first body
 * @param body_b second body
 * @param definition optional joint definition
 * @returns created joint
 */
export function create_distance(body_a: typeof b2d.body, body_b: typeof b2d.body, definition?: any): typeof b2d.joint;
/**
 * Create a filter joint.
 * @param body_a first body
 * @param body_b second body
 * @param definition optional definition table
 * @returns created joint
 */
export function create_filter(body_a: typeof b2d.body, body_b: typeof b2d.body, definition?: any): typeof b2d.joint;
/**
 * Create a friction joint.
 * @param body_a first body
 * @param body_b second body
 * @param definition optional joint definition
 * @returns created joint
 */
export function create_friction(body_a: typeof b2d.body, body_b: typeof b2d.body, definition?: any): typeof b2d.joint;
/**
 * Create a gear joint.
 * @param joint1 first revolute or prismatic joint
 * @param joint2 second revolute or prismatic joint
 * @param definition optional joint definition
 * @returns created joint
 */
export function create_gear(joint1: typeof b2d.joint, joint2: typeof b2d.joint, definition?: any): typeof b2d.joint;
/**
 * Create a motor joint.
 * @param body_a first body
 * @param body_b second body
 * @param definition optional joint definition
 * @returns created joint
 */
export function create_motor(body_a: typeof b2d.body, body_b: typeof b2d.body, definition?: any): typeof b2d.joint;
/**
 * Create a mouse joint.
 * @param body_a first body
 * @param body_b second body
 * @param definition optional joint definition
 * @returns created joint
 */
export function create_mouse(body_a: typeof b2d.body, body_b: typeof b2d.body, definition?: any): typeof b2d.joint;
/**
 * Create a prismatic joint.
 * @param body_a first body
 * @param body_b second body
 * @param definition optional joint definition
 * @returns created joint
 */
export function create_prismatic(body_a: typeof b2d.body, body_b: typeof b2d.body, definition?: any): typeof b2d.joint;
/**
 * Create a pulley joint.
 * @param body_a first body
 * @param body_b second body
 * @param definition optional joint definition
 * @returns created joint
 */
export function create_pulley(body_a: typeof b2d.body, body_b: typeof b2d.body, definition?: any): typeof b2d.joint;
/**
 * Create a revolute joint.
 * @param body_a first body
 * @param body_b second body
 * @param definition optional joint definition
 * @returns created joint
 */
export function create_revolute(body_a: typeof b2d.body, body_b: typeof b2d.body, definition?: any): typeof b2d.joint;
/**
 * Create a rope joint.
 * @param body_a first body
 * @param body_b second body
 * @param definition optional joint definition
 * @returns created joint
 */
export function create_rope(body_a: typeof b2d.body, body_b: typeof b2d.body, definition?: any): typeof b2d.joint;
/**
 * Create a weld joint.
 * @param body_a first body
 * @param body_b second body
 * @param definition optional joint definition
 * @returns created joint
 */
export function create_weld(body_a: typeof b2d.body, body_b: typeof b2d.body, definition?: any): typeof b2d.joint;
/**
 * Create a wheel joint.
 * @param body_a first body
 * @param body_b second body
 * @param definition optional joint definition
 * @returns created joint
 */
export function create_wheel(body_a: typeof b2d.body, body_b: typeof b2d.body, definition?: any): typeof b2d.joint;
/**
 * Destroy a joint created by `b2d.joint`.
 * @param joint joint
 */
export function destroy(joint: typeof b2d.joint): void;
/**
 * Enable or disable joint limits.
 * @param joint prismatic or revolute joint
 * @param enable true to enable limits
 */
export function enable_limit(joint: typeof b2d.joint, enable: boolean): void;
/**
 * Enable or disable the joint motor.
 * @param joint prismatic, revolute, or wheel joint
 * @param enable true to enable the motor
 */
export function enable_motor(joint: typeof b2d.joint, enable: boolean): void;
/**
 * Enable or disable joint spring behavior.
 * @param joint distance, prismatic, revolute, or wheel joint
 * @param enable true to enable the spring
 */
export function enable_spring(joint: typeof b2d.joint, enable: boolean): void;
/**
 * Get the world anchor on body A.
 * @param joint joint
 * @returns world anchor
 */
export function get_anchor_a(joint: typeof b2d.joint): vmath.vector3;
/**
 * Get the world anchor on body B.
 * @param joint joint
 * @returns world anchor
 */
export function get_anchor_b(joint: typeof b2d.joint): vmath.vector3;
/**
 * Get weld joint angular damping ratio.
 * @param joint weld joint
 * @returns damping ratio
 */
export function get_angular_damping_ratio(joint: typeof b2d.joint): number;
/**
 * Get weld joint angular frequency.
 * @param joint weld joint
 * @returns frequency in hertz
 */
export function get_angular_hertz(joint: typeof b2d.joint): number;
/**
 * Get motor joint angular offset.
 * @param joint motor joint
 * @returns angular offset in radians
 */
export function get_angular_offset(joint: typeof b2d.joint): number;
/**
 * Get the first body connected to a joint.
 * @param joint joint
 * @returns body A
 */
export function get_body_a(joint: typeof b2d.joint): typeof b2d.body;
/**
 * Get the second body connected to a joint.
 * @param joint joint
 * @returns body B
 */
export function get_body_b(joint: typeof b2d.joint): typeof b2d.body;
/**
 * Get whether connected bodies can collide.
 * @param joint joint
 * @returns true if connected bodies can collide
 */
export function get_collide_connected(joint: typeof b2d.joint): boolean;
/**
 * Get motor joint correction factor.
 * @param joint motor joint
 * @returns correction factor
 */
export function get_correction_factor(joint: typeof b2d.joint): number;
/**
 * Get the current distance joint length.
 * @param joint distance joint
 * @returns current length in project units
 */
export function get_current_length(joint: typeof b2d.joint): number;
/**
 * Get spring damping ratio.
 * @param joint distance, mouse, weld, or wheel joint
 * @returns damping ratio
 */
export function get_damping_ratio(joint: typeof b2d.joint): number;
/**
 * Get spring frequency.
 * @param joint distance, mouse, weld, or wheel joint
 * @returns frequency in hertz
 */
export function get_frequency(joint: typeof b2d.joint): number;
/**
 * Get pulley ground anchor A.
 * @param joint pulley joint
 * @returns world anchor
 */
export function get_ground_anchor_a(joint: typeof b2d.joint): vmath.vector3;
/**
 * Get pulley ground anchor B.
 * @param joint pulley joint
 * @returns world anchor
 */
export function get_ground_anchor_b(joint: typeof b2d.joint): vmath.vector3;
/**
 * Alias for `b2d.joint.get_frequency`.
 * @param joint distance, mouse, weld, or wheel joint
 * @returns frequency in hertz
 */
export function get_hertz(joint: typeof b2d.joint): number;
/**
 * Get the first joint connected to a gear joint.
 * @param joint gear joint
 * @returns first connected joint
 */
export function get_joint1(joint: typeof b2d.joint): typeof b2d.joint;
/**
 * Get the second joint connected to a gear joint.
 * @param joint gear joint
 * @returns second connected joint
 */
export function get_joint2(joint: typeof b2d.joint): typeof b2d.joint;
/**
 * Get revolute joint angle.
 * @param joint revolute joint
 * @returns angle in radians
 */
export function get_joint_angle(joint: typeof b2d.joint): number;
/**
 * Get joint speed.
 * @param joint prismatic, revolute, or wheel joint
 * @returns joint speed
 */
export function get_joint_speed(joint: typeof b2d.joint): number;
/**
 * Get joint translation.
 * @param joint prismatic or wheel joint
 * @returns translation in project units
 */
export function get_joint_translation(joint: typeof b2d.joint): number;
/**
 * Get the distance joint length.
 * @param joint distance joint
 * @returns length in project units
 */
export function get_length(joint: typeof b2d.joint): number;
/**
 * Get pulley segment length A.
 * @param joint pulley joint
 * @returns length in project units
 */
export function get_length_a(joint: typeof b2d.joint): number;
/**
 * Get pulley segment length B.
 * @param joint pulley joint
 * @returns length in project units
 */
export function get_length_b(joint: typeof b2d.joint): number;
/**
 * Get rope limit state.
 * @param joint rope joint
 * @returns one of the `LIMIT_STATE_*` constants
 */
export function get_limit_state(joint: typeof b2d.joint): unknown;
/**
 * Get weld joint linear damping ratio.
 * @param joint weld joint
 * @returns damping ratio
 */
export function get_linear_damping_ratio(joint: typeof b2d.joint): number;
/**
 * Get weld joint linear frequency.
 * @param joint weld joint
 * @returns frequency in hertz
 */
export function get_linear_hertz(joint: typeof b2d.joint): number;
/**
 * Get motor joint linear offset.
 * @param joint motor joint
 * @returns linear offset in project units
 */
export function get_linear_offset(joint: typeof b2d.joint): vmath.vector3;
/**
 * Get the local anchor on body A.
 * @param joint joint
 * @returns local anchor
 */
export function get_local_anchor_a(joint: typeof b2d.joint): vmath.vector3;
/**
 * Get the local anchor on body B.
 * @param joint joint
 * @returns local anchor
 */
export function get_local_anchor_b(joint: typeof b2d.joint): vmath.vector3;
/**
 * Get the local axis on body A.
 * @param joint prismatic or wheel joint
 * @returns local axis
 */
export function get_local_axis_a(joint: typeof b2d.joint): vmath.vector3;
/**
 * Get the lower joint limit.
 * @param joint prismatic or revolute joint
 * @returns lower limit
 */
export function get_lower_limit(joint: typeof b2d.joint): number;
/**
 * Get maximum force.
 * @param joint mouse or friction joint
 * @returns maximum force
 */
export function get_max_force(joint: typeof b2d.joint): number;
/**
 * Get rope maximum length.
 * @param joint rope joint
 * @returns maximum length in project units
 */
export function get_max_length(joint: typeof b2d.joint): number;
/**
 * Get maximum motor force.
 * @param joint prismatic joint
 * @returns maximum motor force
 */
export function get_max_motor_force(joint: typeof b2d.joint): number;
/**
 * Get maximum motor torque.
 * @param joint revolute or wheel joint
 * @returns maximum motor torque
 */
export function get_max_motor_torque(joint: typeof b2d.joint): number;
/**
 * Get maximum torque.
 * @param joint friction joint
 * @returns maximum torque
 */
export function get_max_torque(joint: typeof b2d.joint): number;
/**
 * Get the distance joint minimum length.
 * @param joint distance joint
 * @returns minimum length in project units
 */
export function get_min_length(joint: typeof b2d.joint): number;
/**
 * Get current motor force.
 * @param joint prismatic joint
 * @param inv_dt inverse time step
 * @returns motor force
 */
export function get_motor_force(joint: typeof b2d.joint, inv_dt: number): number;
/**
 * Get motor speed.
 * @param joint prismatic, revolute, or wheel joint
 * @returns motor speed
 */
export function get_motor_speed(joint: typeof b2d.joint): number;
/**
 * Get current motor torque.
 * @param joint revolute or wheel joint
 * @param inv_dt inverse time step
 * @returns motor torque
 */
export function get_motor_torque(joint: typeof b2d.joint, inv_dt: number): number;
/**
 * Get the target for a mouse joint.
 * @param joint mouse joint
 * @returns world target
 */
export function get_mouse_target(joint: typeof b2d.joint): vmath.vector3;
/**
 * Get joint ratio.
 * @param joint pulley or gear joint
 * @returns joint ratio
 */
export function get_ratio(joint: typeof b2d.joint): number;
/**
 * Get reaction force.
 * @param joint joint
 * @param inv_dt inverse time step
 * @returns reaction force
 */
export function get_reaction_force(joint: typeof b2d.joint, inv_dt: number): vmath.vector3;
/**
 * Get reaction torque.
 * @param joint joint
 * @param inv_dt inverse time step
 * @returns reaction torque
 */
export function get_reaction_torque(joint: typeof b2d.joint, inv_dt: number): number;
/**
 * Get the reference angle.
 * @param joint prismatic, revolute, or weld joint
 * @returns reference angle in radians
 */
export function get_reference_angle(joint: typeof b2d.joint): number;
/**
 * Get spring frequency.
 * @param joint distance, mouse, prismatic, revolute, or wheel joint
 * @returns frequency in hertz
 */
export function get_spring_hertz(joint: typeof b2d.joint): number;
/**
 * Get the joint type.
 * @param joint joint
 * @returns one of the `JOINT_TYPE_*` constants
 */
export function get_type(joint: typeof b2d.joint): unknown;
/**
 * Get the upper joint limit.
 * @param joint prismatic or revolute joint
 * @returns upper limit
 */
export function get_upper_limit(joint: typeof b2d.joint): number;
/**
 * Get the world owning a joint.
 * @param joint joint
 * @returns owning world
 */
export function get_world(joint: typeof b2d.joint): typeof b2d.world;
/**
 * Get whether the joint is active.
 * @param joint joint
 * @returns true if the joint is active
 */
export function is_active(joint: typeof b2d.joint): boolean;
/**
 * Get whether joint limits are enabled.
 * @param joint prismatic or revolute joint
 * @returns true if limits are enabled
 */
export function is_limit_enabled(joint: typeof b2d.joint): boolean;
/**
 * Get whether the joint motor is enabled.
 * @param joint prismatic, revolute, or wheel joint
 * @returns true if the motor is enabled
 */
export function is_motor_enabled(joint: typeof b2d.joint): boolean;
/**
 * Get whether joint spring behavior is enabled.
 * @param joint distance, prismatic, revolute, or wheel joint
 * @returns true if the spring is enabled
 */
export function is_spring_enabled(joint: typeof b2d.joint): boolean;
/**
 * Validate a joint handle.
 * @param joint joint
 * @returns true if the joint handle still refers to a live Box2D joint
 */
export function is_valid(joint: typeof b2d.joint): boolean;
/**
 * Set weld joint angular damping ratio.
 * @param joint weld joint
 * @param ratio damping ratio
 */
export function set_angular_damping_ratio(joint: typeof b2d.joint, ratio: number): void;
/**
 * Set weld joint angular frequency.
 * @param joint weld joint
 * @param hertz frequency in hertz
 */
export function set_angular_hertz(joint: typeof b2d.joint, hertz: number): void;
/**
 * Set motor joint angular offset.
 * @param joint motor joint
 * @param offset angular offset in radians
 */
export function set_angular_offset(joint: typeof b2d.joint, offset: number): void;
/**
 * Set whether connected bodies can collide.
 * @param joint joint
 * @param collide true if connected bodies can collide
 */
export function set_collide_connected(joint: typeof b2d.joint, collide: boolean): void;
/**
 * Set motor joint correction factor.
 * @param joint motor joint
 * @param factor correction factor
 */
export function set_correction_factor(joint: typeof b2d.joint, factor: number): void;
/**
 * Set spring damping ratio.
 * @param joint distance, mouse, weld, or wheel joint
 * @param ratio damping ratio
 */
export function set_damping_ratio(joint: typeof b2d.joint, ratio: number): void;
/**
 * Set spring frequency.
 * @param joint distance, mouse, weld, or wheel joint
 * @param frequency frequency in hertz
 */
export function set_frequency(joint: typeof b2d.joint, frequency: number): void;
/**
 * Alias for `b2d.joint.set_frequency`.
 * @param joint distance, mouse, weld, or wheel joint
 * @param hertz frequency in hertz
 */
export function set_hertz(joint: typeof b2d.joint, hertz: number): void;
/**
 * Set the distance joint length.
 * @param joint distance joint
 * @param length length in project units
 */
export function set_length(joint: typeof b2d.joint, length: number): void;
/**
 * Set the distance joint length range.
 * @param joint distance joint
 * @param min_length minimum length in project units
 * @param max_length maximum length in project units
 */
export function set_length_range(joint: typeof b2d.joint, min_length: number, max_length: number): void;
/**
 * Set joint limits.
 * @param joint prismatic or revolute joint
 * @param lower lower limit
 * @param upper upper limit
 */
export function set_limits(joint: typeof b2d.joint, lower: number, upper: number): void;
/**
 * Set weld joint linear damping ratio.
 * @param joint weld joint
 * @param ratio damping ratio
 */
export function set_linear_damping_ratio(joint: typeof b2d.joint, ratio: number): void;
/**
 * Set weld joint linear frequency.
 * @param joint weld joint
 * @param hertz frequency in hertz
 */
export function set_linear_hertz(joint: typeof b2d.joint, hertz: number): void;
/**
 * Set motor joint linear offset.
 * @param joint motor joint
 * @param offset linear offset in project units
 */
export function set_linear_offset(joint: typeof b2d.joint, offset: vmath.vector3): void;
/**
 * Set maximum force.
 * @param joint mouse or friction joint
 * @param force maximum force
 */
export function set_max_force(joint: typeof b2d.joint, force: number): void;
/**
 * Set rope maximum length.
 * @param joint rope joint
 * @param length maximum length in project units
 */
export function set_max_length(joint: typeof b2d.joint, length: number): void;
/**
 * Set maximum motor force.
 * @param joint prismatic joint
 * @param force maximum motor force
 */
export function set_max_motor_force(joint: typeof b2d.joint, force: number): void;
/**
 * Set maximum motor torque.
 * @param joint revolute or wheel joint
 * @param torque maximum motor torque
 */
export function set_max_motor_torque(joint: typeof b2d.joint, torque: number): void;
/**
 * Set maximum torque.
 * @param joint friction joint
 * @param torque maximum torque
 */
export function set_max_torque(joint: typeof b2d.joint, torque: number): void;
/**
 * Set the distance joint minimum length.
 * @param joint distance joint
 * @param length minimum length in project units
 */
export function set_min_length(joint: typeof b2d.joint, length: number): void;
/**
 * Set motor speed.
 * @param joint prismatic, revolute, or wheel joint
 * @param speed motor speed
 */
export function set_motor_speed(joint: typeof b2d.joint, speed: number): void;
/**
 * Set the target for a mouse joint.
 * @param joint mouse joint
 * @param target world target
 */
export function set_mouse_target(joint: typeof b2d.joint, target: vmath.vector3): void;
/**
 * Set gear joint ratio.
 * @param joint gear joint
 * @param ratio gear ratio
 */
export function set_ratio(joint: typeof b2d.joint, ratio: number): void;
/**
 * Set weld joint reference angle.
 * @param joint weld joint
 * @param angle reference angle in radians
 */
export function set_reference_angle(joint: typeof b2d.joint, angle: number): void;
/**
 * Alias for `b2d.joint.set_damping_ratio`.
 * @param joint distance, mouse, weld, or wheel joint
 * @param ratio damping ratio
 */
export function set_spring_damping_ratio(joint: typeof b2d.joint, ratio: number): void;
/**
 * Set spring frequency.
 * @param joint distance, mouse, prismatic, revolute, or wheel joint
 * @param hertz frequency in hertz
 */
export function set_spring_hertz(joint: typeof b2d.joint, hertz: number): void;
/**
 * Wake the bodies connected to a joint.
 * @param joint joint
 */
export function wake_bodies(joint: typeof b2d.joint): void;
}
}

declare namespace b2d {
export namespace shape {
export namespace SHAPE_TYPE {
export namespace shape {
/**
 * Box shape type alias. Uses the polygon enum value, but indicates the `hx`/`hy` box convenience format.
 */
export const SHAPE_TYPE_BOX: unknown;
/**
 * Capsule shape type.
 */
export const SHAPE_TYPE_CAPSULE: unknown;
/**
 * Chain shape type.
 */
export const SHAPE_TYPE_CHAIN: unknown;
/**
 * Circle shape type.
 */
export const SHAPE_TYPE_CIRCLE: unknown;
/**
 * Edge shape type alias. Compatibility alias for `b2d.shape.SHAPE_TYPE_SEGMENT`.
 */
export const SHAPE_TYPE_EDGE: unknown;
/**
 * Grid shape type.
 */
export const SHAPE_TYPE_GRID: unknown;
/**
 * Polygon shape type.
 */
export const SHAPE_TYPE_POLYGON: unknown;
/**
 * Segment shape type.
 */
export const SHAPE_TYPE_SEGMENT: unknown;
}
}/**
 * Check if contact events are enabled for a shape.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns true if contact events are enabled
 */
export function are_contact_events_enabled(shape_id: typeof b2d.shape): boolean;
/**
 * Check if hit events are enabled for a shape.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns true if hit events are enabled
 */
export function are_hit_events_enabled(shape_id: typeof b2d.shape): boolean;
/**
 * Check if pre-solve events are enabled for a shape.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns true if pre-solve events are enabled
 */
export function are_pre_solve_events_enabled(shape_id: typeof b2d.shape): boolean;
/**
 * Check if sensor events are enabled for a shape.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns true if sensor events are enabled
 */
export function are_sensor_events_enabled(shape_id: typeof b2d.shape): boolean;
/**
 * Enable or disable contact events for a shape.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @param enable true to enable contact events
 */
export function enable_contact_events(shape_id: typeof b2d.shape, enable: boolean): void;
/**
 * Enable or disable hit events for a shape.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @param enable true to enable hit events
 */
export function enable_hit_events(shape_id: typeof b2d.shape, enable: boolean): void;
/**
 * Enable or disable pre-solve events for a shape.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @param enable true to enable pre-solve events
 */
export function enable_pre_solve_events(shape_id: typeof b2d.shape, enable: boolean): void;
/**
 * Enable or disable sensor events for a shape.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @param enable true to enable sensor events
 */
export function enable_sensor_events(shape_id: typeof b2d.shape, enable: boolean): void;
/**
 * Get the body owning a shape.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns owning body
 */
export function get_body(shape_id: typeof b2d.shape): typeof b2d.body;
/**
 * Get the closest point on a shape.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @param target world target point
 * @returns closest world point on the shape
 */
export function get_closest_point(shape_id: typeof b2d.shape, target: vmath.vector3): vmath.vector3;
/**
 * Get shape contact capacity.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns maximum contact data count
 */
export function get_contact_capacity(shape_id: typeof b2d.shape): number;
/**
 * Get touching contact data for a shape.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns touching contacts
 */
export function get_contact_data(shape_id: typeof b2d.shape): unknown;
/**
 * Get mass data for a shape.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns shape mass data
 */
export function get_mass_data(shape_id: typeof b2d.shape): unknown;
/**
 * Get shape material id.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns shape material id
 */
export function get_material(shape_id: typeof b2d.shape): number;
/**
 * Get sensor overlap capacity.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns maximum sensor overlap count
 */
export function get_sensor_capacity(shape_id: typeof b2d.shape): number;
/**
 * Get sensor overlaps.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns overlapping shapes
 */
export function get_sensor_overlaps(shape_id: typeof b2d.shape): unknown;
/**
 * Get a shape's geometry.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns shape table with numeric `type` from `b2d.shape.SHAPE_TYPE_*`
 */
export function get_shape(shape_id: typeof b2d.shape): unknown;
/**
 * Get the world owning a shape.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns owning world
 */
export function get_world(shape_id: typeof b2d.shape): typeof b2d.world;
/**
 * Validate a shape handle.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @returns true if the shape handle still refers to a live Box2D shape
 */
export function is_valid(shape_id: typeof b2d.shape): boolean;
/**
 * Ray cast a shape directly.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @param origin world ray origin
 * @param translation world ray translation
 * @param max_fraction optional maximum translation fraction, defaults to 1
 * @returns cast result, or `nil`
 */
export function ray_cast(shape_id: typeof b2d.shape, origin: vmath.vector3, translation: vmath.vector3, max_fraction?: number): unknown | undefined;
/**
 * Set shape material id.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @param material shape material id
 */
export function set_material(shape_id: typeof b2d.shape, material: number): void;
/**
 * This updates the shape geometry using the same table format as
`b2d.body.create_shape` and `b2d.shape.get_shape`. The body mass is not
updated unless `update_mass` is true.
 * @param shape_id shape handle from a shape info table, or pass `body, shape_index`
 * @param definition shape table with numeric `type` from `b2d.shape.SHAPE_TYPE_*`
 * @param update_mass true to reset body mass from shapes
 * @example ```lua
local body = b2d.get_body("#collisionobject")

-- Move a circle shape relative to the body origin.
local circle = b2d.shape.get_shape(body, 1)
circle.center = vmath.vector3(24, 0, 0)
b2d.shape.set_shape(body, 1, circle, true)

-- Replace a segment shape's local endpoints.
b2d.shape.set_shape(body, 2, {
    type = b2d.shape.SHAPE_TYPE_SEGMENT,
    v1 = vmath.vector3(-32, 0, 0),
    v2 = vmath.vector3( 32, 0, 0),
})

-- Update a box shape using the polygon box convenience format.
b2d.shape.set_shape(body, 3, {
    type = b2d.shape.SHAPE_TYPE_BOX,
    hx = 16,
    hy = 8,
    center = vmath.vector3(0, 20, 0),
    angle = math.rad(30),
}, true)
```
 */
export function set_shape(shape_id: typeof b2d.shape, definition: any, update_mass: boolean): void;
}
}

declare namespace b2d {
export namespace world {
/**
 * The return value is the fraction of `translation` that can be traveled before collision,
or 1 if there is no hit.
 * @param world world
 * @param capsule mover capsule
 * @param translation capsule displacement
 * @param filter optional query filter
 * @returns travel fraction before collision
 */
export function cast_mover(world: typeof b2d.world, capsule: any, translation: vmath.vector3, filter?: any): number;
/**
 * Cast a ray.
 * @param world world from b2d.get_world or b2d.body.get_world
 * @param origin world ray origin
 * @param translation world ray translation
 * @param filter optional query filter
 * @param max_results optional maximum result count
 * @returns ray-cast hits & broad-phase query statistics
 */
export function cast_ray(world: typeof b2d.world, origin: vmath.vector3, translation: vmath.vector3, filter?: any, max_results?: number): LuaMultiReturn<[unknown, unknown]>;
/**
 * Cast a ray and return the closest hit.
 * @param world world from b2d.get_world or b2d.body.get_world
 * @param origin world ray origin
 * @param translation world ray translation
 * @param filter optional query filter
 * @returns closest hit, or `nil`
 */
export function cast_ray_closest(world: typeof b2d.world, origin: vmath.vector3, translation: vmath.vector3, filter?: any): unknown | undefined;
/**
 * Uses Box2D v2 time-of-impact for fixture child shapes that support distance proxies.
Grid fixture children are skipped.
 * @param world world from b2d.get_world or b2d.body.get_world
 * @param shape query shape
 * @param translation world shape translation
 * @param filter optional query filter
 * @param max_results optional maximum result count
 * @returns shape-cast hits & broad-phase query statistics
 */
export function cast_shape(world: typeof b2d.world, shape: any, translation: vmath.vector3, filter?: any, max_results?: number): LuaMultiReturn<[unknown, unknown]>;
/**
 * Collide a mover capsule against the world.
 * @param world world
 * @param capsule mover capsule
 * @param filter optional query filter
 * @param max_results optional maximum result count. Omit or pass 0 for unlimited results.
 * @returns collision planes
 */
export function collide_mover(world: typeof b2d.world, capsule: any, filter?: any, max_results?: number): unknown;
/**
 * Enable or disable continuous collision.
 * @param world world
 * @param enable true to enable continuous collision
 */
export function enable_continuous(world: typeof b2d.world, enable: boolean): void;
/**
 * Enable or disable world sleeping.
 * @param world world
 * @param enable true to allow sleeping
 */
export function enable_sleeping(world: typeof b2d.world, enable: boolean): void;
/**
 * Enable or disable speculative collision.
 * @param world world
 * @param enable true to enable speculative collision
 */
export function enable_speculative(world: typeof b2d.world, enable: boolean): void;
/**
 * Enable or disable warm starting.
 * @param world world
 * @param enable true to enable warm starting
 */
export function enable_warm_starting(world: typeof b2d.world, enable: boolean): void;
/**
 * Apply an explosion impulse.
 * @param world world
 * @param definition explosion definition
 */
export function explode(world: typeof b2d.world, definition: any): void;
/**
 * Get the number of awake bodies.
 * @param world world
 * @returns awake body count
 */
export function get_awake_body_count(world: typeof b2d.world): number;
/**
 * Get world counters.
 * @param world world
 * @returns world counters
 */
export function get_counters(world: typeof b2d.world): unknown;
/**
 * Get world gravity.
 * @param world world
 * @returns gravity vector
 */
export function get_gravity(world: typeof b2d.world): vmath.vector3;
/**
 * Get the hit event threshold.
 * @param world world
 * @returns hit event threshold in project units per second
 */
export function get_hit_event_threshold(world: typeof b2d.world): number;
/**
 * Get the maximum linear speed.
 * @param world world
 * @returns maximum linear speed in project units per second
 */
export function get_maximum_linear_speed(world: typeof b2d.world): number;
/**
 * Get world profiling data.
 * @param world world
 * @returns world profiling data
 */
export function get_profile(world: typeof b2d.world): unknown;
/**
 * Get the restitution threshold.
 * @param world world
 * @returns restitution threshold in project units per second
 */
export function get_restitution_threshold(world: typeof b2d.world): number;
/**
 * Get whether continuous collision is enabled.
 * @param world world
 * @returns true if continuous collision is enabled
 */
export function is_continuous_enabled(world: typeof b2d.world): boolean;
/**
 * The world is locked during callbacks and some simulation phases. Functions
marked as locked during callbacks cannot be called while this returns true.
 * @param world world
 * @returns true if the world is locked
 */
export function is_locked(world: typeof b2d.world): boolean;
/**
 * Get whether world sleeping is enabled.
 * @param world world
 * @returns true if sleeping is enabled
 */
export function is_sleeping_enabled(world: typeof b2d.world): boolean;
/**
 * Check whether a world handle is valid.
 * @param world world
 * @returns true if the world handle is valid
 */
export function is_valid(world: typeof b2d.world): boolean;
/**
 * Get whether warm starting is enabled.
 * @param world world
 * @returns true if warm starting is enabled
 */
export function is_warm_starting_enabled(world: typeof b2d.world): boolean;
/**
 * Overlap an AABB.
 * @param world world from b2d.get_world or b2d.body.get_world
 * @param aabb query bounds
 * @param filter optional query filter
 * @param max_results optional maximum result count
 * @returns overlapping fixtures & broad-phase query statistics
 */
export function overlap_aabb(world: typeof b2d.world, aabb: any, filter?: any, max_results?: number): LuaMultiReturn<[unknown, unknown]>;
/**
 * Overlap a shape.
 * @param world world from b2d.get_world or b2d.body.get_world
 * @param shape query shape
 * @param filter optional query filter
 * @param max_results optional maximum result count
 * @returns overlapping fixtures & broad-phase query statistics
 */
export function overlap_shape(world: typeof b2d.world, shape: any, filter?: any, max_results?: number): LuaMultiReturn<[unknown, unknown]>;
/**
 * Rebuild the static broad-phase tree.
 * @param world world
 */
export function rebuild_static_tree(world: typeof b2d.world): void;
/**
 * Set contact solver tuning.
 * @param world world
 * @param hertz contact stiffness frequency in hertz
 * @param damping_ratio contact damping ratio
 * @param pushout pushout velocity in project units per second
 */
export function set_contact_tuning(world: typeof b2d.world, hertz: number, damping_ratio: number, pushout: number): void;
/**
 * Set world gravity.
 * @param world world
 * @param gravity gravity vector
 */
export function set_gravity(world: typeof b2d.world, gravity: vmath.vector3): void;
/**
 * Set the hit event threshold.
 * @param world world
 * @param threshold hit event threshold in project units per second
 */
export function set_hit_event_threshold(world: typeof b2d.world, threshold: number): void;
/**
 * Set joint solver tuning.
 * @param world world
 * @param hertz joint stiffness frequency in hertz
 * @param damping_ratio joint damping ratio
 */
export function set_joint_tuning(world: typeof b2d.world, hertz: number, damping_ratio: number): void;
/**
 * Set the maximum linear speed.
 * @param world world
 * @param speed maximum linear speed in project units per second
 */
export function set_maximum_linear_speed(world: typeof b2d.world, speed: number): void;
/**
 * Collisions below this relative speed use inelastic collision response.
 * @param world world
 * @param threshold restitution threshold in project units per second
 */
export function set_restitution_threshold(world: typeof b2d.world, threshold: number): void;
}
}

declare namespace buffer {
export namespace VALUE_TYPE {
/**
 * float32 Float, single precision, 4 bytes
 */
export const VALUE_TYPE_FLOAT32: unknown;
/**
 * int16 Signed integer, 2 bytes
 */
export const VALUE_TYPE_INT16: unknown;
/**
 * int32 Signed integer, 4 bytes
 */
export const VALUE_TYPE_INT32: unknown;
/**
 * int64 Signed integer, 8 bytes
 */
export const VALUE_TYPE_INT64: unknown;
/**
 * int8 Signed integer, 1 byte
 */
export const VALUE_TYPE_INT8: unknown;
/**
 * uint16 Unsigned integer, 2 bytes
 */
export const VALUE_TYPE_UINT16: unknown;
/**
 * uint32 Unsigned integer, 4 bytes
 */
export const VALUE_TYPE_UINT32: unknown;
/**
 * uint64 Unsigned integer, 8 bytes
 */
export const VALUE_TYPE_UINT64: unknown;
/**
 * uint8 Unsigned integer, 1 byte
 */
export const VALUE_TYPE_UINT8: unknown;
}/**
 * Copy all data streams from one buffer to another, element wise.
⚠ Each of the source streams must have a matching stream in the
destination buffer. The streams must match in both type and size.
The source and destination buffer can be the same.
 * @param dst the destination buffer
 * @param dstoffset the offset to start copying data to
 * @param src the source data buffer
 * @param srcoffset the offset to start copying data from
 * @param count the number of elements to copy
 * @example How to copy elements (e.g. vertices) from one buffer to another
```lua
-- copy entire buffer
buffer.copy_buffer(dstbuffer, 0, srcbuffer, 0, #srcbuffer)

-- copy last 10 elements to the front of another buffer
buffer.copy_buffer(dstbuffer, 0, srcbuffer, #srcbuffer - 10, 10)
```
 */
export function copy_buffer(dst: any, dstoffset: number, src: any, srcoffset: number, count: number): void;
/**
 * Copy a specified amount of data from one stream to another.
⚠ The value type and size must match between source and destination streams.
The source and destination streams can be the same.
 * @param dst the destination stream
 * @param dstoffset the offset to start copying data to (measured in value type)
 * @param src the source data stream
 * @param srcoffset the offset to start copying data from (measured in value type)
 * @param count the number of values to copy (measured in value type)
 * @example How to update a texture of a sprite:
```lua
-- copy entire stream
local srcstream = buffer.get_stream(srcbuffer, hash("xyz"))
local dststream = buffer.get_stream(dstbuffer, hash("xyz"))
buffer.copy_stream(dststream, 0, srcstream, 0, #srcstream)
```
 */
export function copy_stream(dst: any, dstoffset: number, src: any, srcoffset: number, count: number): void;
/**
 * Create a new data buffer containing a specified set of streams. A data buffer
can contain one or more streams with typed data. This is useful for managing
compound data, for instance a vertex buffer could contain separate streams for
vertex position, color, normal etc.
 * @param element_count The number of elements the buffer should hold
 * @param declaration A table where each entry (table) describes a stream

hash | string `name`: The name of the stream
buffer.VALUE_TYPE `type`: The data type of the stream
number `count`: The number of values each element should hold

 * @returns the new buffer
 * @example How to create and initialize a buffer
```lua
function init(self)
  local size = 128
  self.image = buffer.create( size * size, { {name=hash("rgb"), type=buffer.VALUE_TYPE_UINT8, count=3 } })
  self.imagestream = buffer.get_stream(self.image, hash("rgb"))

  for y=0,self.height-1 do
     for x=0,self.width-1 do
         local index = y * self.width * 3 + x * 3 + 1
         self.imagestream[index + 0] = self.r
         self.imagestream[index + 1] = self.g
         self.imagestream[index + 2] = self.b
     end
  end
```
 */
export function create(element_count: number, declaration: { hash: hash | string; type: number; count: number }): unknown;
/**
 * Get a copy of all the bytes from a specified stream as a Lua string.
 * @param buffer the source buffer
 * @param stream_name the name of the stream
 * @returns the buffer data as a Lua string
 */
export function get_bytes(buffer: any, stream_name: hash): string;
/**
 * Get a named metadata entry from a buffer along with its type.
 * @param buf the buffer to get the metadata from
 * @param metadata_name name of the metadata entry
 * @returns table of metadata values or `nil` if the entry does not exist & numeric type of values or `nil`
 * @example How to get a metadata entry from a buffer
```lua
-- retrieve a metadata entry named "somefloats" and its nomeric type
local values, type = buffer.get_metadata(buf, hash("somefloats"))
if metadata then print(#metadata.." values in 'somefloats'") end
```
 */
export function get_metadata(buf: any, metadata_name: hash | string): LuaMultiReturn<[unknown | undefined, unknown | undefined]>;
/**
 * Get a specified stream from a buffer.
 * @param buffer the buffer to get the stream from
 * @param stream_name the stream name
 * @returns the data stream
 */
export function get_stream(buffer: any, stream_name: hash | string): unknown;
/**
 * Creates or updates a metadata array entry on a buffer.
⚠ The value type and count given when updating the entry should match those used when first creating it.
 * @param buf the buffer to set the metadata on
 * @param metadata_name name of the metadata entry
 * @param values actual metadata, an array of numeric values
 * @param value_type type of values when stored
 * @example How to set a metadata entry on a buffer
```lua
-- create a new metadata entry with three floats
buffer.set_metadata(buf, hash("somefloats"), {1.5, 3.2, 7.9}, buffer.VALUE_TYPE_FLOAT32)
-- ...
-- update to a new set of values
buffer.set_metadata(buf, hash("somefloats"), {-2.5, 10.0, 32.2}, buffer.VALUE_TYPE_FLOAT32)
```
 */
export function set_metadata(buf: any, metadata_name: hash | string, values: number[] | LuaSet<number>, value_type: any): void;
}

declare namespace bullet3d {
/**
 * This returns both rigid bodies and ghost trigger objects.
This function raises an error unless the collection uses 3D physics.
 * @param url collision object component URL
 * @returns the collision object, or `nil`
 */
export function get_collision_object(url: string | hash | url): unknown | undefined;
/**
 * Returns the id of the game object that owns the collision-object component.
Accepts both rigid bodies and ghost trigger objects.
Raises a Lua error if the handle is invalid or its game object has been deleted.
 * @param object the Bullet collision object
 * @returns the game object id, or `nil` if the collision object has no associated game object
 * @example ```lua
local object = bullet3d.get_collision_object("#collisionobject")
local id = bullet3d.get_gameobject_id(object)
```
 */
export function get_gameobject_id(object: any | any): hash | undefined;
/**
 * Trigger components are ghost objects, so this function returns `nil` for them.
This function raises an error unless the collection uses 3D physics.
 * @param url collision object component URL
 * @returns the rigid body handle, or `nil`
 * @example ```lua
local world = bullet3d.get_world()
local body = bullet3d.get_rigid_body("#collisionobject")
if world and body and bullet3d.rigid_body.is_valid(body) then
    bullet3d.rigid_body.apply_central_impulse(body, vmath.vector3(0, 10, 0))
end

-- A trigger is a collision object, not a rigid body.
local trigger = bullet3d.get_collision_object("#trigger")
assert(trigger and bullet3d.get_rigid_body("#trigger") == nil)
```
 */
export function get_rigid_body(url: string | hash | url): unknown | undefined;
/**
 * Get the Bullet version
 * @returns version information
 */
export function get_version(): unknown;
/**
 * This function raises an error unless the collection uses 3D physics.
 * @returns the world, or `nil` if the collection has no physics world
 */
export function get_world(): unknown | undefined;
export namespace version_info {
/**
 * major version number
 */
export let major: number;
/**
 * minor version number
 */
export let minor: number;
/**
 * compact numeric Bullet version
 */
export let number: number;
/**
 * full Bullet version string
 */
export let version: string;
}}

declare namespace bullet3d {
export namespace collision_object {
export namespace ACTIVATION_STATE {
/**
 * Active simulation state.
 */
export const ACTIVE_TAG: unknown;
/**
 * Disable automatic deactivation.
 */
export const DISABLE_DEACTIVATION: unknown;
/**
 * Disable simulation.
 */
export const DISABLE_SIMULATION: unknown;
/**
 * Sleeping simulation state.
 */
export const ISLAND_SLEEPING: unknown;
/**
 * Wants-deactivation simulation state.
 */
export const WANTS_DEACTIVATION: unknown;
}export namespace COLLISION_FLAG {
/**
 * Character collision object flag.
 */
export const CF_CHARACTER_OBJECT: unknown;
/**
 * Custom material callback flag.
 */
export const CF_CUSTOM_MATERIAL_CALLBACK: unknown;
/**
 * Disable SPU collision processing flag.
 */
export const CF_DISABLE_SPU_COLLISION_PROCESSING: unknown;
/**
 * Disable debug visualization flag.
 */
export const CF_DISABLE_VISUALIZE_OBJECT: unknown;
/**
 * Zero-valued default dynamic-object flag. Compare the complete collision-flags value with this constant; do not pass it to `has_collision_flag`, since zero is not a bit that can be tested.
 */
export const CF_DYNAMIC_OBJECT: unknown;
/**
 * Kinematic collision object flag.
 */
export const CF_KINEMATIC_OBJECT: unknown;
/**
 * Disable contact response flag.
 */
export const CF_NO_CONTACT_RESPONSE: unknown;
/**
 * Static collision object flag.
 */
export const CF_STATIC_OBJECT: unknown;
}export namespace INTERNAL_TYPE {
/**
 * Generic collision object type.
 */
export const CO_COLLISION_OBJECT: unknown;
/**
 * Ghost collision object type.
 */
export const CO_GHOST_OBJECT: unknown;
/**
 * Height-field fluid collision object type.
 */
export const CO_HF_FLUID: unknown;
/**
 * Rigid body collision object type.
 */
export const CO_RIGID_BODY: unknown;
/**
 * Soft body collision object type.
 */
export const CO_SOFT_BODY: unknown;
}/**
 * Activate a collision object
 * @param object collision object
 * @param force force activation of a static or kinematic object; defaults to `false`
 */
export function activate(object: any, force?: boolean): void;
/**
 * Force the activation state
 * @param object collision object
 * @param state activation state
 */
export function force_activation_state(object: any, state: any): void;
/**
 * Get the activation state
 * @param object collision object
 * @returns activation state
 */
export function get_activation_state(object: any): unknown;
/**
 * Get the CCD motion threshold
 * @param object collision object
 * @returns threshold in Defold units
 */
export function get_ccd_motion_threshold(object: any): number;
/**
 * Get the CCD swept sphere radius
 * @param object collision object
 * @returns radius in Defold units
 */
export function get_ccd_swept_sphere_radius(object: any): number;
/**
 * Returns the raw unsigned 16-bit filter group that Defold assigned to the
object's Bullet broadphase proxy. Use this value as `category_bits` in a
`bullet3d.world` query filter. Bullet applies reciprocal filtering: the
query's `mask_bits` must include this group, and the query's `category_bits`
must be included in the object's filter mask.
 * @param object collision object in a Bullet world
 * @returns raw unsigned 16-bit collision filter group
 */
export function get_collision_filter_group(object: any): number;
/**
 * Returns the raw unsigned 16-bit filter mask that Defold assigned to the
object's Bullet broadphase proxy. Use this value as `mask_bits` in a
`bullet3d.world` query filter. Bullet applies reciprocal filtering: the
query's `category_bits` must be included in this mask, and the query's
`mask_bits` must include the object's filter group.
 * @param object collision object in a Bullet world
 * @returns raw unsigned 16-bit collision filter mask
 */
export function get_collision_filter_mask(object: any): number;
/**
 * Get collision flags
 * @param object collision object
 * @returns bit field of `CF_*` constants
 */
export function get_collision_flags(object: any): number;
/**
 * Get the contact processing threshold
 * @param object collision object
 * @returns threshold in Defold units
 */
export function get_contact_processing_threshold(object: any): number;
/**
 * Get deactivation time
 * @param object collision object
 * @returns deactivation time
 */
export function get_deactivation_time(object: any): number;
/**
 * Get friction
 * @param object collision object
 * @returns friction coefficient
 */
export function get_friction(object: any): number;
/**
 * Get the Bullet collision object type
 * @param object collision object
 * @returns native collision object type
 */
export function get_internal_type(object: any): unknown;
/**
 * Get the world position
 * @param object collision object
 * @returns world position in Defold units
 */
export function get_position(object: any): vmath.vector3;
/**
 * Get restitution
 * @param object collision object
 * @returns restitution coefficient
 */
export function get_restitution(object: any): number;
/**
 * Get the world rotation
 * @param object collision object
 * @returns world rotation
 */
export function get_rotation(object: any): vmath.quaternion;
/**
 * Get the world transform
 * @param object collision object
 * @returns world position in Defold units & world rotation
 */
export function get_world_transform(object: any): LuaMultiReturn<[vmath.vector3, vmath.quaternion]>;
/**
 * Test a collision flag
 * @param object collision object
 * @param flag collision flag or mask
 * @returns `true` when all requested flag bits are set
 */
export function has_collision_flag(object: any, flag: number): boolean;
/**
 * Test whether the object responds to contacts
 * @param object collision object
 * @returns contact response state
 */
export function has_contact_response(object: any): boolean;
/**
 * This exposes Bullet's native `btCollisionObject::isActive` result. It is
`false` for `ISLAND_SLEEPING` and `DISABLE_SIMULATION`, and `true` for the
other activation states available to Defold collision objects. It is
unrelated to whether the Defold component is enabled.
 * @param object collision object
 * @returns active state
 */
export function is_active(object: any): boolean;
/**
 * Box2D-style name for the same simulation state returned by
bullet3d.collision_object.is_active.
 * @param object collision object
 * @returns `false` when sleeping or simulation is disabled
 */
export function is_awake(object: any): boolean;
/**
 * Test whether the object is a ghost trigger
 * @param object collision object
 * @returns ghost object state
 */
export function is_ghost_object(object: any): boolean;
/**
 * Test whether the object is kinematic
 * @param object collision object
 * @returns kinematic state
 */
export function is_kinematic(object: any): boolean;
/**
 * Test whether the object is a rigid body
 * @param object collision object
 * @returns rigid body state
 */
export function is_rigid_body(object: any): boolean;
/**
 * Test whether the object is static
 * @param object collision object
 * @returns static state
 */
export function is_static(object: any): boolean;
/**
 * Test whether the object is static or kinematic
 * @param object collision object
 * @returns static or kinematic state
 */
export function is_static_or_kinematic(object: any): boolean;
/**
 * Test whether a collision object handle is valid
 * @param object collision object
 * @returns `true` if the native object still exists
 */
export function is_valid(object: any): boolean;
/**
 * Set the activation state
 * @param object collision object
 * @param state activation state
 */
export function set_activation_state(object: any, state: any): void;
/**
 * Passing `true` calls Bullet's `activate()`. Passing `false` requests the
native `ISLAND_SLEEPING` state. As in Bullet, static or kinematic objects are
not activated without force, and protected `DISABLE_DEACTIVATION` or
`DISABLE_SIMULATION` states are not replaced by a sleeping request.
 * @param object collision object
 * @param awake requested awake state
 */
export function set_awake(object: any, awake: boolean): void;
/**
 * Set the CCD motion threshold
 * @param object collision object
 * @param threshold finite non-negative threshold in Defold units
 * @example Enable continuous collision detection for a small, fast-moving body:
```lua
function init(self)
    local body = bullet3d.get_rigid_body("#collisionobject")
    bullet3d.collision_object.set_ccd_swept_sphere_radius(body, 0.25)
    bullet3d.collision_object.set_ccd_motion_threshold(body, 0.5)
end
```
 */
export function set_ccd_motion_threshold(object: any, threshold: number): void;
/**
 * Set the CCD swept sphere radius
 * @param object collision object
 * @param radius finite non-negative radius in Defold units
 */
export function set_ccd_swept_sphere_radius(object: any, radius: number): void;
/**
 * Set the contact processing threshold
 * @param object collision object
 * @param threshold finite threshold in Defold units
 */
export function set_contact_processing_threshold(object: any, threshold: number): void;
/**
 * Set deactivation time
 * @param object collision object
 * @param seconds finite deactivation time
 */
export function set_deactivation_time(object: any, seconds: number): void;
/**
 * Set friction
 * @param object collision object
 * @param friction finite friction coefficient
 */
export function set_friction(object: any, friction: number): void;
/**
 * The owning game object's position is updated as well.
 * @param object collision object
 * @param position finite world position in Defold units
 */
export function set_position(object: any, position: vmath.vector3): void;
/**
 * Set restitution
 * @param object collision object
 * @param restitution finite restitution coefficient
 */
export function set_restitution(object: any, restitution: number): void;
/**
 * The owning game object's rotation is updated as well.
 * @param object collision object
 * @param rotation finite, non-zero world rotation; normalized by the binding
 */
export function set_rotation(object: any, rotation: vmath.quaternion): void;
/**
 * The owning game object's position and rotation are updated as well, so the
transform persists when Defold synchronizes game objects into Bullet.
 * @param object collision object
 * @param position finite world position in Defold units
 * @param rotation finite, non-zero world rotation; normalized by the binding
 * @example Move a collision object while preserving its rotation:
```lua
function init(self)
    local object = bullet3d.get_collision_object("#collisionobject")
    local position, rotation = bullet3d.collision_object.get_world_transform(object)
    bullet3d.collision_object.set_world_transform(
        object,
        position + vmath.vector3(0, 5, 0),
        rotation)
    bullet3d.collision_object.activate(object, true)
end
```
 */
export function set_world_transform(object: any, position: vmath.vector3, rotation: vmath.quaternion): void;
}
}

declare namespace bullet3d {
/**
 * Generic spring 6-DOF constraints use a scale-independent damping factor from
0 to 1, where 1 means no damping. Hinge2 constraints use a damping coefficient
where 0 means no damping and any non-negative value is accepted. Hinge2
angular damping is automatically converted using `physics.scale` squared.
 * @param constraint spring 6-DOF or hinge2 constraint
 * @param axis one-based axis from 1 to 6
 * @param damping damping value in the range required by the constraint type
 */
export function constraint_set_spring_damping(constraint: any, axis: number, damping: number): void;
export namespace constraint {
export namespace CONSTRAINT_TYPE {
export namespace constraint {
/**
 * Cone-twist constraint type
 */
export const CONSTRAINT_TYPE_CONE_TWIST: unknown;
/**
 * Generic 6-DOF constraint type
 */
export const CONSTRAINT_TYPE_GENERIC_6DOF: unknown;
/**
 * Generic spring 6-DOF constraint type
 */
export const CONSTRAINT_TYPE_GENERIC_6DOF_SPRING: unknown;
/**
 * Hinge constraint type
 */
export const CONSTRAINT_TYPE_HINGE: unknown;
/**
 * Hinge2 constraint type
 */
export const CONSTRAINT_TYPE_HINGE2: unknown;
/**
 * Point-to-point constraint type
 */
export const CONSTRAINT_TYPE_POINT_TO_POINT: unknown;
/**
 * Slider constraint type
 */
export const CONSTRAINT_TYPE_SLIDER: unknown;
/**
 * Universal constraint type
 */
export const CONSTRAINT_TYPE_UNIVERSAL: unknown;
}
}export namespace anchor_axes_params {
/**
 * world-space anchor
 */
export let anchor: vmath.vector3;
/**
 * first non-zero world-space axis
 */
export let axis1: vmath.vector3;
/**
 * second non-zero world-space axis, orthogonal to `axis1`
 */
export let axis2: vmath.vector3;
/**
 * whether connected bodies can collide; defaults to `false`
 */
export let collide_connected_: boolean;
}export namespace cone_twist_params {
/**
 * whether to constrain angular motion only
 */
export let angular_only_: boolean;
/**
 * whether connected bodies can collide; defaults to `false`
 */
export let collide_connected_: boolean;
/**
 * local body-A frame position
 */
export let frame_a_position: vmath.vector3;
/**
 * local body-A frame rotation
 */
export let frame_a_rotation: vmath.quaternion;
/**
 * local body-B frame position
 */
export let frame_b_position_: vmath.vector3;
/**
 * local body-B frame rotation
 */
export let frame_b_rotation_: vmath.quaternion;
}/**
 * The world is derived from `body_a`.
 * @param body_a first body
 * @param body_b second body or world
 * @param params local frames and options
 * @returns cone-twist constraint
 */
export function create_cone_twist(body_a: any, body_b: any | undefined, params: any): unknown;
/**
 * The params table requires local frame A and, for a two-body constraint,
local frame B. It optionally accepts `collide_connected`. The world is
derived from `body_a`. The active 6-DOF solver ignores its legacy
linear-reference-frame selector, so that field is rejected rather than
silently accepted.
 * @param body_a first body
 * @param body_b second body or world
 * @param params local frames and options
 * @returns generic 6-DOF constraint
 */
export function create_generic_6dof(body_a: any, body_b: any | undefined, params: any): unknown;
/**
 * Both bodies and both local frames are required. The params table optionally
accepts `collide_connected`. The world is derived from `body_a`. The active
spring 6-DOF solver ignores its legacy linear-reference-frame selector, so
that field is rejected rather than silently accepted.
 * @param body_a first body
 * @param body_b second body
 * @param params local frames and options
 * @returns spring 6-DOF constraint
 * @example Create a spring that moves along its first linear axis:
```lua
function init(self)
    local body_a = bullet3d.get_rigid_body("/body_a#collisionobject")
    local body_b = bullet3d.get_rigid_body("/body_b#collisionobject")
    self.spring = bullet3d.constraint.create_generic_6dof_spring(body_a, body_b, {
        frame_a_position = vmath.vector3(),
        frame_a_rotation = vmath.quat(),
        frame_b_position = vmath.vector3(),
        frame_b_rotation = vmath.quat(),
    })
    bullet3d.constraint.set_limit(self.spring, 1, -1, 1)
    bullet3d.constraint.enable_spring(self.spring, 1, true)
    bullet3d.constraint.set_spring_stiffness(self.spring, 1, 20)
    bullet3d.constraint.set_spring_damping(self.spring, 1, 0.5)
    bullet3d.constraint.set_spring_equilibrium_point(self.spring, 1, 0)
end

function final(self)
    if self.spring and bullet3d.constraint.is_valid(self.spring) then
        bullet3d.constraint.destroy(self.spring)
    end
end
```
 */
export function create_generic_6dof_spring(body_a: any, body_b: any, params: any): unknown;
/**
 * The world is derived from `body_a`.
 * @param body_a first body
 * @param body_b second body or world
 * @param params local frames and options
 * @returns hinge constraint
 * @example Create a motorized hinge with a 90-degree range:
```lua
function init(self)
    local body_a = bullet3d.get_rigid_body("/door#collisionobject")
    local body_b = bullet3d.get_rigid_body("/frame#collisionobject")
    self.hinge = bullet3d.constraint.create_hinge(body_a, body_b, {
        frame_a_position = vmath.vector3(-0.5, 0, 0),
        frame_a_rotation = vmath.quat(),
        frame_b_position = vmath.vector3(0.5, 0, 0),
        frame_b_rotation = vmath.quat(),
    })
    bullet3d.constraint.set_hinge_limits(self.hinge, -math.pi / 4, math.pi / 4)
    bullet3d.constraint.set_hinge_motor(self.hinge, true, 1.5, 2.5)
end

function final(self)
    if self.hinge and bullet3d.constraint.is_valid(self.hinge) then
        bullet3d.constraint.destroy(self.hinge)
    end
end
```
 */
export function create_hinge(body_a: any, body_b: any | undefined, params: any): unknown;
/**
 * Both bodies are required. Its initial linear suspension travel is one Defold
unit in either direction. The world is derived from `body_a`.
 * @param body_a first body
 * @param body_b second body
 * @param params anchor, axes, and options
 * @returns hinge2 constraint
 */
export function create_hinge2(body_a: any, body_b: any, params: any): unknown;
/**
 * The world is derived from `body_a`; both bodies must belong to that same world.
 * @param body_a first body
 * @param body_b second body or world
 * @param params pivots and options
 * @returns point-to-point constraint
 * @example Join two bodies at matching local pivots and explicitly destroy the
constraint when the script is finalized:
```lua
function init(self)
    local body_a = bullet3d.get_rigid_body("/body_a#collisionobject")
    local body_b = bullet3d.get_rigid_body("/body_b#collisionobject")
    self.constraint = bullet3d.constraint.create_point_to_point(body_a, body_b, {
        pivot_a = vmath.vector3(0.5, 0, 0),
        pivot_b = vmath.vector3(-0.5, 0, 0),
    })
end

function final(self)
    if self.constraint and bullet3d.constraint.is_valid(self.constraint) then
        bullet3d.constraint.destroy(self.constraint)
    end
end
```
 */
export function create_point_to_point(body_a: any, body_b: any | undefined, params: any): unknown;
/**
 * The world is derived from `body_a`.
 * @param body_a first body
 * @param body_b second body or world
 * @param params local frames and options
 * @returns slider constraint
 */
export function create_slider(body_a: any, body_b: any | undefined, params: any): unknown;
/**
 * Both bodies are required. The world is derived from `body_a`.
 * @param body_a first body
 * @param body_b second body
 * @param params anchor, axes, and options
 * @returns universal constraint
 */
export function create_universal(body_a: any, body_b: any, params: any): unknown;
/**
 * Destroy a constraint
 * @param constraint constraint
 */
export function destroy(constraint: any): void;
/**
 * Enable or disable the cone-twist motor
 * @param constraint cone-twist constraint
 * @param enabled motor state
 */
export function enable_cone_twist_motor(constraint: any, enabled: boolean): void;
/**
 * Enable or disable a spring axis
 * @param constraint spring 6-DOF or hinge2 constraint
 * @param axis one-based axis from 1 to 6
 * @param enabled spring state
 */
export function enable_spring(constraint: any, axis: number, enabled: boolean): void;
export namespace generic_6dof_params {
/**
 * whether connected bodies can collide; defaults to `false`
 */
export let collide_connected_: boolean;
/**
 * local body-A frame position
 */
export let frame_a_position: vmath.vector3;
/**
 * local body-A frame rotation
 */
export let frame_a_rotation: vmath.quaternion;
/**
 * local body-B frame position
 */
export let frame_b_position_: vmath.vector3;
/**
 * local body-B frame rotation
 */
export let frame_b_rotation_: vmath.quaternion;
}export namespace generic_6dof_spring_params {
/**
 * whether connected bodies can collide; defaults to `false`
 */
export let collide_connected_: boolean;
/**
 * local body-A frame position
 */
export let frame_a_position: vmath.vector3;
/**
 * local body-A frame rotation
 */
export let frame_a_rotation: vmath.quaternion;
/**
 * local body-B frame position
 */
export let frame_b_position: vmath.vector3;
/**
 * local body-B frame rotation
 */
export let frame_b_rotation: vmath.quaternion;
}/**
 * Get a current 6-DOF angle
 * @param constraint 6-DOF-derived constraint
 * @param axis one-based angular-axis index from 1 to 3
 * @returns current angle in radians
 */
export function get_6dof_angle(constraint: any, axis: number): number;
/**
 * Get a current 6-DOF angular axis
 * @param constraint 6-DOF-derived constraint
 * @param axis one-based angular-axis index from 1 to 3
 * @returns world-space unit axis
 */
export function get_6dof_axis(constraint: any, axis: number): vmath.vector3;
/**
 * Axes 1-3 are linear and axes 4-6 are angular. Generic 6-DOF, generic spring
6-DOF, and universal constraints support bounce only on angular axes; hinge2
supports it on every axis. Linear target velocity uses Defold units per
second and angular target velocity uses radians per second. `max_force` is a
force for linear axes and a torque in Defold squared units for angular axes.
 * @param constraint 6-DOF-derived constraint
 * @param axis one-based axis from 1 to 6
 * @returns motor state & linear or angular target velocity & maximum motor force for linear axes or torque for angular axes & bounce from 0 to 1
 */
export function get_6dof_motor(constraint: any, axis: number): LuaMultiReturn<[boolean, number, number, number]>;
/**
 * Get a current 6-DOF linear position
 * @param constraint 6-DOF-derived constraint
 * @param axis one-based linear-axis index from 1 to 3
 * @returns relative position in Defold units
 */
export function get_6dof_position(constraint: any, axis: number): number;
/**
 * Get universal or hinge2 anchors
 * @param constraint universal or hinge2 constraint
 * @returns world-space anchor on body A & world-space anchor on body B
 */
export function get_anchors(constraint: any): LuaMultiReturn<[vmath.vector3, vmath.vector3]>;
/**
 * Get universal or hinge2 angles
 * @param constraint universal or hinge2 constraint
 * @returns first angle in radians & second angle in radians
 */
export function get_angles(constraint: any): LuaMultiReturn<[number, number]>;
/**
 * Get universal or hinge2 axes
 * @param constraint universal or hinge2 constraint
 * @returns first world-space unit axis & second world-space unit axis
 */
export function get_axes(constraint: any): LuaMultiReturn<[vmath.vector3, vmath.vector3]>;
/**
 * Get the first linked body
 * @param constraint constraint
 * @returns first body
 */
export function get_body_a(constraint: any): unknown;
/**
 * Get the second linked body
 * @param constraint constraint
 * @returns second body, or nil for a world constraint
 */
export function get_body_b(constraint: any): unknown | undefined;
/**
 * Get whether connected bodies can collide
 * @param constraint constraint
 * @returns whether connected bodies can collide
 */
export function get_collide_connected(constraint: any): boolean;
/**
 * Get cone-twist angular spans
 * @param constraint cone-twist constraint
 * @returns first swing span in radians & second swing span in radians & twist span in radians
 */
export function get_cone_twist_limits(constraint: any): LuaMultiReturn<[number, number, number]>;
/**
 * Supported constraint types are hinge, cone-twist, generic 6-DOF, generic
spring 6-DOF, slider, universal, and hinge2. Point-to-point constraints use
`get_pivots` instead.
Returns position and rotation. For one-body generic 6-DOF and slider
constraints this is the user-body frame, despite Bullet storing it as its
native frame B.
 * @param constraint framed constraint
 * @returns local position & local rotation
 */
export function get_frame_a(constraint: any): LuaMultiReturn<[vmath.vector3, vmath.quaternion]>;
/**
 * Supports the same constraint types as `get_frame_a`. For a one-body
constraint, this is the frame attached to the fixed world body.
 * @param constraint framed constraint
 * @returns local position or world frame position & local rotation or world frame rotation
 */
export function get_frame_b(constraint: any): LuaMultiReturn<[vmath.vector3, vmath.quaternion]>;
/**
 * Get the current hinge angle
 * @param constraint hinge constraint
 * @returns angle in radians
 */
export function get_hinge_angle(constraint: any): number;
/**
 * Get hinge angular limits
 * @param constraint hinge constraint
 * @returns lower angle in radians & upper angle in radians
 */
export function get_hinge_limits(constraint: any): LuaMultiReturn<[number, number]>;
/**
 * Get hinge motor settings
 * @param constraint hinge constraint
 * @returns motor state & angular target velocity in radians per second & maximum angular motor impulse in Defold squared units
 */
export function get_hinge_motor(constraint: any): LuaMultiReturn<[boolean, number, number]>;
/**
 * Axes 1-3 return linear limits in Defold units. Axes 4-6 return angular
limits in radians.
 * @param constraint 6-DOF-derived constraint
 * @param axis one-based axis from 1 to 6
 * @returns lower limit & upper limit
 */
export function get_limit(constraint: any, axis: number): LuaMultiReturn<[number, number]>;
/**
 * Get point-to-point pivots
 * @param constraint point-to-point constraint
 * @returns local body-A pivot & local body-B pivot or world anchor
 */
export function get_pivots(constraint: any): LuaMultiReturn<[vmath.vector3, vmath.vector3]>;
/**
 * Get slider limits
 * @param constraint slider constraint
 * @returns lower linear limit in Defold units & upper linear limit in Defold units & lower angular limit in radians & upper angular limit in radians
 */
export function get_slider_limits(constraint: any): LuaMultiReturn<[number, number, number, number]>;
/**
 * The linear motor uses Defold units per second and maximum force. The angular
motor uses radians per second and maximum torque in Defold squared units.
 * @param constraint slider constraint
 * @param motor `linear` or `angular`
 * @returns motor state & linear or angular target velocity & maximum linear force or angular torque
 */
export function get_slider_motor(constraint: any, motor: string): LuaMultiReturn<[boolean, number, number]>;
/**
 * Get the current slider position
 * @param constraint slider constraint
 * @returns current linear position in Defold units
 */
export function get_slider_position(constraint: any): number;
/**
 * Get the current cone-twist twist angle
 * @param constraint cone-twist constraint
 * @returns twist angle in radians
 */
export function get_twist_angle(constraint: any): number;
/**
 * Get the constraint type
 * @param constraint constraint
 * @returns constraint type
 */
export function get_type(constraint: any): unknown;
/**
 * Returns a stable lowercase diagnostic name such as `"hinge"` or
`"generic_6dof_spring"`.
 * @param constraint constraint
 * @returns constraint type name
 */
export function get_type_name(constraint: any): string;
/**
 * Get the slider linear reference-frame choice
 * @param constraint slider constraint
 * @returns true when linear calculations reference frame A
 */
export function get_use_linear_reference_frame_a(constraint: any): boolean;
/**
 * Get the owning world
 * @param constraint constraint
 * @returns owning world
 */
export function get_world(constraint: any): unknown;
export namespace hinge_params {
/**
 * whether to constrain angular motion only
 */
export let angular_only_: boolean;
/**
 * whether connected bodies can collide; defaults to `false`
 */
export let collide_connected_: boolean;
/**
 * local body-A frame position
 */
export let frame_a_position: vmath.vector3;
/**
 * local body-A frame rotation
 */
export let frame_a_rotation: vmath.quaternion;
/**
 * local body-B frame position
 */
export let frame_b_position_: vmath.vector3;
/**
 * local body-B frame rotation
 */
export let frame_b_rotation_: vmath.quaternion;
/**
 * whether angular calculations reference frame A
 */
export let use_reference_frame_a_: boolean;
}/**
 * Test whether a constraint is active in its world
 * @param constraint constraint
 * @returns false while a linked body is disabled
 */
export function is_active(constraint: any): boolean;
/**
 * Test angular-only mode
 * @param constraint hinge or cone-twist constraint
 * @returns angular-only state
 */
export function is_angular_only(constraint: any): boolean;
/**
 * Both a ranged and a locked axis are considered limited; a free axis is not.
 * @param constraint 6-DOF-derived constraint
 * @param axis one-based axis from 1 to 6
 * @returns limit state
 */
export function is_limited(constraint: any, axis: number): boolean;
/**
 * Test whether a cone-twist is past its swing limit
 * @param constraint cone-twist constraint
 * @returns swing-limit state
 */
export function is_past_swing_limit(constraint: any): boolean;
/**
 * Test whether a constraint handle is valid
 * @param constraint constraint handle
 * @returns true while the native constraint exists
 */
export function is_valid(constraint: any): boolean;
export namespace point_to_point_params {
/**
 * whether connected bodies can collide; defaults to `false`
 */
export let collide_connected_: boolean;
/**
 * local body-A pivot
 */
export let pivot_a: vmath.vector3;
/**
 * local body-B pivot or world-space anchor
 */
export let pivot_b_: vmath.vector3;
}/**
 * Linear and angular values use the units described by `get_6dof_motor`.
 * @param constraint 6-DOF-derived constraint
 * @param axis one-based axis from 1 to 6
 * @param enabled motor state
 * @param target_velocity linear or angular target velocity
 * @param max_force non-negative maximum motor force for linear axes or torque for angular axes
 * @param bounce optional bounce from 0 to 1; defaults to `0`
 */
export function set_6dof_motor(constraint: any, axis: number, enabled: boolean, target_velocity: number, max_force: number, bounce?: number | undefined): void;
/**
 * Set angular-only mode
 * @param constraint hinge or cone-twist constraint
 * @param angular_only angular-only state
 */
export function set_angular_only(constraint: any, angular_only: boolean): void;
/**
 * Set cone-twist angular spans
 * @param constraint cone-twist constraint
 * @param swing_span_1 non-negative first swing span in radians
 * @param swing_span_2 non-negative second swing span in radians
 * @param twist_span non-negative twist span in radians
 * @param softness optional softness from 0 to 1; defaults to `1`
 * @param bias optional bias from 0 to 1; defaults to `0.3`
 * @param relaxation optional relaxation from 0 to 1; defaults to `1`
 */
export function set_cone_twist_limits(constraint: any, swing_span_1: number, swing_span_2: number, twist_span: number, softness?: number | undefined, bias?: number | undefined, relaxation?: number | undefined): void;
/**
 * By default, `target` is the desired rotation of body A relative to body B.
With `constraint_space` set, it is the desired rotation of frame A relative
to frame B in constraint space.
 * @param constraint cone-twist constraint
 * @param target finite, non-zero target orientation; normalized by the binding
 * @param constraint_space optional target-is-in-constraint-space flag; defaults to `false`
 */
export function set_cone_twist_motor_target(constraint: any, target: vmath.quaternion, constraint_space?: boolean | undefined): void;
/**
 * Frame mutation is supported for hinge, generic 6-DOF, generic spring 6-DOF,
and slider constraints. Cone-twist, universal, and hinge2 frames are
read-only through this API.
 * @param constraint mutable framed constraint
 * @param position finite local position
 * @param rotation finite, non-zero local rotation; normalized by the binding
 */
export function set_frame_a(constraint: any, position: vmath.vector3, rotation: vmath.quaternion): void;
/**
 * Supports the same constraint types as `set_frame_a`. For a one-body
constraint, this changes the frame attached to the fixed world body.
 * @param constraint mutable framed constraint
 * @param position finite local position or world frame position
 * @param rotation finite, non-zero local or world frame rotation; normalized by the binding
 */
export function set_frame_b(constraint: any, position: vmath.vector3, rotation: vmath.quaternion): void;
/**
 * This function only supports hinges attached to the world. For a two-body
hinge, change both local frames with `set_frame_a` and `set_frame_b`.
 * @param constraint one-body hinge constraint
 * @param axis non-zero axis in body-A space
 */
export function set_hinge_axis(constraint: any, axis: vmath.vector3): void;
/**
 * Set hinge angular limits
 * @param constraint hinge constraint
 * @param lower lower angle in radians
 * @param upper upper angle in radians
 * @param bias optional limit bias from 0 to 1; defaults to `0.3`
 * @param relaxation optional relaxation from 0 to 1; defaults to `1`
 */
export function set_hinge_limits(constraint: any, lower: number, upper: number, bias?: number | undefined, relaxation?: number | undefined): void;
/**
 * Set hinge motor settings
 * @param constraint hinge constraint
 * @param enabled motor state
 * @param target_velocity angular target velocity in radians per second
 * @param max_impulse non-negative maximum angular motor impulse in Defold squared units
 */
export function set_hinge_motor(constraint: any, enabled: boolean, target_velocity: number, max_impulse: number): void;
/**
 * Set a hinge motor angle target
 * @param constraint hinge constraint
 * @param target_angle target angle in radians
 * @param time_step positive step duration in seconds
 */
export function set_hinge_motor_target(constraint: any, target_angle: number, time_step: number): void;
/**
 * Axes 1-3 use Defold units and axes 4-6 use radians. A lower value less than
the upper value creates a limited range, equal values lock the axis, and a
lower value greater than the upper value makes the axis free.
 * @param constraint 6-DOF-derived constraint
 * @param axis one-based axis from 1 to 6
 * @param lower lower limit
 * @param upper upper limit
 */
export function set_limit(constraint: any, axis: number, lower: number, upper: number): void;
/**
 * Set point-to-point pivots
 * @param constraint point-to-point constraint
 * @param pivot_a local body-A pivot
 * @param pivot_b local body-B pivot or world anchor
 */
export function set_pivots(constraint: any, pivot_a: vmath.vector3, pivot_b: vmath.vector3): void;
/**
 * Each lower/upper pair follows Bullet's limit convention: lower less than
upper creates a limited range, equal values lock that axis, and lower greater
than upper makes it free. Bullet normalizes the angular limits.
 * @param constraint slider constraint
 * @param lower_linear lower linear limit in Defold units
 * @param upper_linear upper linear limit in Defold units
 * @param lower_angular lower angular limit in radians
 * @param upper_angular upper angular limit in radians
 */
export function set_slider_limits(constraint: any, lower_linear: number, upper_linear: number, lower_angular: number, upper_angular: number): void;
/**
 * Linear and angular values use the units described by `get_slider_motor`.
 * @param constraint slider constraint
 * @param motor `linear` or `angular`
 * @param enabled motor state
 * @param target_velocity linear or angular target velocity
 * @param max_force non-negative maximum linear force or angular torque
 */
export function set_slider_motor(constraint: any, motor: string, enabled: boolean, target_velocity: number, max_force: number): void;
/**
 * With no axis, captures all current transforms. With an axis and no value,
captures that axis. Linear values use Defold units and angular values use
radians.
 * @param constraint spring 6-DOF or hinge2 constraint
 * @param axis optional one-based axis from 1 to 6
 * @param value optional explicit equilibrium value
 */
export function set_spring_equilibrium_point(constraint: any, axis?: number | undefined, value?: number | undefined): void;
/**
 * Linear stiffness values are independent of `physics.scale`. Angular
stiffness values are automatically converted using `physics.scale` squared.
 * @param constraint spring 6-DOF or hinge2 constraint
 * @param axis one-based axis from 1 to 6
 * @param stiffness non-negative stiffness
 */
export function set_spring_stiffness(constraint: any, axis: number, stiffness: number): void;
export namespace slider_params {
/**
 * whether connected bodies can collide; defaults to `false`
 */
export let collide_connected_: boolean;
/**
 * local body-A frame position
 */
export let frame_a_position: vmath.vector3;
/**
 * local body-A frame rotation
 */
export let frame_a_rotation: vmath.quaternion;
/**
 * local body-B frame position
 */
export let frame_b_position_: vmath.vector3;
/**
 * local body-B frame rotation
 */
export let frame_b_rotation_: vmath.quaternion;
/**
 * whether linear calculations reference frame A
 */
export let use_linear_reference_frame_a_: boolean;
}}
}

declare namespace bullet3d {
export namespace rigid_body {
export namespace FLAG {
/**
 * Disable automatic world gravity. Set this bit before assigning custom body gravity that must survive later world-gravity changes or re-adding the body to a world.
 */
export const BT_DISABLE_WORLD_GRAVITY: unknown;
/**
 * Enable explicit gyroscopic force integration.
 */
export const BT_ENABLE_GYROSCOPIC_FORCE_EXPLICIT: unknown;
/**
 * Enable implicit body-space gyroscopic force integration. This flag is enabled by default for newly constructed rigid bodies.
 */
export const BT_ENABLE_GYROSCOPIC_FORCE_IMPLICIT_BODY: unknown;
/**
 * Enable implicit world-space gyroscopic force integration.
 */
export const BT_ENABLE_GYROSCOPIC_FORCE_IMPLICIT_WORLD: unknown;
}/**
 * Apply a force at the center of mass
 * @param body rigid body
 * @param force force in Defold units
 */
export function apply_central_force(body: any, force: vmath.vector3): void;
/**
 * Apply an impulse at the center of mass
 * @param body rigid body
 * @param impulse impulse in Defold units
 */
export function apply_central_impulse(body: any, impulse: vmath.vector3): void;
/**
 * This has the same point semantics as `b2d.body.apply_force`: `world_position`
is the point where the force is applied. The binding converts it to the
center-of-mass-relative offset expected by Bullet's `applyForce` method.
 * @param body rigid body
 * @param force force in Defold units
 * @param world_position application point in world space and Defold units
 * @example Apply an upward force at the game object's current world position:
```lua
function init(self)
    local body = bullet3d.get_rigid_body("#collisionobject")
    local force = vmath.vector3(0, 100, 0)
    bullet3d.rigid_body.apply_force(body, force, go.get_world_position())
end
```
 */
export function apply_force(body: any, force: vmath.vector3, world_position: vmath.vector3): void;
/**
 * This exposes Bullet's `btRigidBody::applyForce` point convention directly.
`relative_position` is an offset from the body's center of mass expressed in
world axes, not a world position or body-local coordinate.
 * @param body rigid body
 * @param force force in Defold units
 * @param relative_position center-of-mass-relative offset in world axes and Defold units
 */
export function apply_force_at_relative_position(body: any, force: vmath.vector3, relative_position: vmath.vector3): void;
/**
 * This exposes Bullet's `btRigidBody::applyImpulse` point convention directly.
`relative_position` is an offset from the body's center of mass expressed in
world axes, not a world position or body-local coordinate.
 * @param body rigid body
 * @param impulse impulse in Defold units
 * @param relative_position center-of-mass-relative offset in world axes and Defold units
 */
export function apply_impulse(body: any, impulse: vmath.vector3, relative_position: vmath.vector3): void;
/**
 * This has the same point semantics as `b2d.body.apply_linear_impulse`.
`world_position` is converted to the center-of-mass-relative offset expected
by Bullet's `applyImpulse` method.
 * @param body rigid body
 * @param impulse impulse in Defold units
 * @param world_position application point in world space and Defold units
 */
export function apply_linear_impulse(body: any, impulse: vmath.vector3, world_position: vmath.vector3): void;
/**
 * Apply torque
 * @param body rigid body
 * @param torque torque in Defold squared units
 */
export function apply_torque(body: any, torque: vmath.vector3): void;
/**
 * Apply a torque impulse
 * @param body rigid body
 * @param impulse angular impulse in Defold squared units
 */
export function apply_torque_impulse(body: any, impulse: vmath.vector3): void;
/**
 * Clear accumulated force and torque
 * @param body rigid body
 */
export function clear_forces(body: any): void;
/**
 * Calls Bullet's native `btRigidBody::getAabb`, which immediately calculates
the bounds from the body's current collision shape and world transform. This
does not read the broadphase proxy's cached AABB.
 * @param body rigid body
 * @returns world-space bounds in Defold units
 */
export function compute_aabb(body: any): unknown;
/**
 * Get angular damping
 * @param body rigid body
 * @returns angular damping
 */
export function get_angular_damping(body: any): number;
/**
 * Get the angular factor
 * @param body rigid body
 * @returns per-axis angular factor
 */
export function get_angular_factor(body: any): vmath.vector3;
/**
 * Get the angular sleeping threshold
 * @param body rigid body
 * @returns threshold in radians per second
 */
export function get_angular_sleeping_threshold(body: any): number;
/**
 * Get angular velocity
 * @param body rigid body
 * @returns angular velocity in radians per second
 */
export function get_angular_velocity(body: any): vmath.vector3;
/**
 * Get the center-of-mass world position
 * @param body rigid body
 * @returns center-of-mass position in Defold units
 */
export function get_center_of_mass_position(body: any): vmath.vector3;
/**
 * Get linear and angular damping
 * @param body rigid body
 * @returns linear damping & angular damping
 */
export function get_damping(body: any): LuaMultiReturn<[number, number]>;
/**
 * Get rigid body flags
 * @param body rigid body
 * @returns rigid body flags
 */
export function get_flags(body: any): number;
/**
 * Get body gravity
 * @param body rigid body
 * @returns gravity in Defold units per second squared
 */
export function get_gravity(body: any): vmath.vector3;
/**
 * Get inverse mass
 * @param body rigid body
 * @returns inverse mass
 */
export function get_inverse_mass(body: any): number;
/**
 * Get linear damping
 * @param body rigid body
 * @returns linear damping
 */
export function get_linear_damping(body: any): number;
/**
 * Get the linear factor
 * @param body rigid body
 * @returns per-axis linear factor
 */
export function get_linear_factor(body: any): vmath.vector3;
/**
 * Get the linear sleeping threshold
 * @param body rigid body
 * @returns threshold in Defold units per second
 */
export function get_linear_sleeping_threshold(body: any): number;
/**
 * Get linear velocity
 * @param body rigid body
 * @returns velocity in Defold units per second
 */
export function get_linear_velocity(body: any): vmath.vector3;
/**
 * This has the same point semantics as
`b2d.body.get_linear_velocity_from_local_point`. The local origin is the
body's center of mass.
 * @param body rigid body
 * @param local_point point in body-local space and Defold units
 * @returns point velocity in Defold units per second
 */
export function get_linear_velocity_from_local_point(body: any, local_point: vmath.vector3): vmath.vector3;
/**
 * This has the same point semantics as
`b2d.body.get_linear_velocity_from_world_point`.
 * @param body rigid body
 * @param world_point point in world space and Defold units
 * @returns point velocity in Defold units per second
 */
export function get_linear_velocity_from_world_point(body: any, world_point: vmath.vector3): vmath.vector3;
/**
 * Returns the diagonal local inertia in Defold mass-times-distance-squared
units. A zero component denotes an axis with zero inverse inertia.
 * @param body rigid body
 * @returns diagonal local inertia
 */
export function get_local_inertia(body: any): vmath.vector3;
/**
 * Get mass
 * @param body rigid body
 * @returns mass, or zero for an infinite-mass body
 */
export function get_mass(body: any): number;
/**
 * Get total accumulated force
 * @param body rigid body
 * @returns accumulated force in Defold units
 */
export function get_total_force(body: any): vmath.vector3;
/**
 * Get total accumulated torque
 * @param body rigid body
 * @returns accumulated torque in Defold squared units
 */
export function get_total_torque(body: any): vmath.vector3;
/**
 * The relative position is expressed in world axes. Despite Bullet's function
name, it is not a body-local coordinate.
 * @param body rigid body
 * @param relative_position center-of-mass-relative offset in world axes and Defold units
 * @returns point velocity in Defold units per second
 */
export function get_velocity_in_local_point(body: any, relative_position: vmath.vector3): vmath.vector3;
/**
 * Get the body's world
 * @param body rigid body
 * @returns owning world
 */
export function get_world(body: any): unknown;
/**
 * Test a rigid body flag
 * @param body rigid body
 * @param flag flag or mask
 * @returns `true` when all requested flag bits are set
 */
export function has_flag(body: any, flag: number): boolean;
/**
 * Test whether a handle refers to a valid rigid body
 * @param body rigid body
 * @returns rigid body validity
 */
export function is_valid(body: any): boolean;
/**
 * Set angular damping
 * @param body rigid body
 * @param damping finite angular damping in `[0, 1]`
 */
export function set_angular_damping(body: any, damping: number): void;
/**
 * Set the angular factor
 * @param body rigid body
 * @param factor per-axis angular factor
 */
export function set_angular_factor(body: any, factor: vmath.vector3): void;
/**
 * Set angular velocity
 * @param body rigid body
 * @param velocity finite angular velocity in radians per second
 */
export function set_angular_velocity(body: any, velocity: vmath.vector3): void;
/**
 * Set linear and angular damping
 * @param body rigid body
 * @param linear finite linear damping in `[0, 1]`
 * @param angular finite angular damping in `[0, 1]`
 */
export function set_damping(body: any, linear: number, angular: number): void;
/**
 * This replaces the complete flag mask. Every enabled gyroscopic mode is
evaluated independently, so clear existing gyroscopic mode bits before
selecting a different mode.
 * @param body rigid body
 * @param flags rigid body flags
 */
export function set_flags(body: any, flags: number): void;
/**
 * A later `bullet3d.world.set_gravity()` call, or removing and re-adding the
body to a world, can overwrite custom body gravity unless the body's
`BT_DISABLE_WORLD_GRAVITY` flag is set.
 * @param body rigid body
 * @param gravity gravity in Defold units per second squared
 * @example Give one body persistent custom gravity without discarding its other flags:
```lua
function init(self)
    local body = bullet3d.get_rigid_body("#collisionobject")
    local flags = bullet3d.rigid_body.get_flags(body)
    flags = bit.bor(flags, bullet3d.rigid_body.BT_DISABLE_WORLD_GRAVITY)
    bullet3d.rigid_body.set_flags(body, flags)
    bullet3d.rigid_body.set_gravity(body, vmath.vector3(0, 4, 0))
end
```
 */
export function set_gravity(body: any, gravity: vmath.vector3): void;
/**
 * Set linear damping
 * @param body rigid body
 * @param damping finite linear damping in `[0, 1]`
 */
export function set_linear_damping(body: any, damping: number): void;
/**
 * Set the linear factor
 * @param body rigid body
 * @param factor per-axis linear factor
 */
export function set_linear_factor(body: any, factor: vmath.vector3): void;
/**
 * Set linear velocity
 * @param body rigid body
 * @param velocity finite velocity in Defold units per second
 */
export function set_linear_velocity(body: any, velocity: vmath.vector3): void;
/**
 * Recalculates local inertia from the body's current collision shape. Only a
dynamic body can be changed; zero mass cannot be used to convert it into a
static body. Values too small to have a finite native inverse are rejected.
The body is activated after the update.
 * @param body dynamic rigid body
 * @param mass finite mass greater than zero
 * @example Change the mass of a dynamic collision object and inspect its recalculated inertia:
```lua
function init(self)
    local body = bullet3d.get_rigid_body("#collisionobject")
    bullet3d.rigid_body.set_mass(body, 5)
    print("local inertia", bullet3d.rigid_body.get_local_inertia(body))
end
```
 */
export function set_mass(body: any, mass: number): void;
/**
 * Sets mass and diagonal local inertia together, updates the world-space
inertia tensor, and activates the body. Only dynamic bodies are accepted.
A zero inertia component is allowed and disables angular response on that
local axis; negative, non-finite, or nonzero values too small to have a
finite native inverse are rejected.
 * @param body dynamic rigid body
 * @param mass finite mass greater than zero
 * @param local_inertia finite non-negative diagonal local inertia in Defold mass-times-distance-squared units
 */
export function set_mass_properties(body: any, mass: number, local_inertia: vmath.vector3): void;
/**
 * Set the sleeping thresholds
 * @param body rigid body
 * @param linear finite non-negative linear threshold in Defold units per second
 * @param angular finite non-negative angular threshold in radians per second
 */
export function set_sleeping_thresholds(body: any, linear: number, angular: number): void;
}
}

declare namespace bullet3d {
export namespace collision_object {
/**
 * Get one attached shape by one-based index.
 * @param object collision object
 * @param shape_index one-based shape index
 * @returns borrowed logical shape handle
 */
export function get_shape(object: any, shape_index: number): unknown;
/**
 * Get the number of shapes attached to a collision object.
 * @param object collision object
 * @returns shape count
 */
export function get_shape_count(object: any): number;
/**
 * Get all attached shapes.
 * @param object collision object
 * @returns array of borrowed shape handles
 * @example Enumerate the logical shapes attached to a collision object:
```lua
function init(self)
    local object = bullet3d.get_collision_object("#collisionobject")
    for _, shape in ipairs(bullet3d.collision_object.get_shapes(object)) do
        local index = bullet3d.shape.get_index(shape)
        local data = bullet3d.shape.get_shape(shape)
        print("shape", index, "type", data.type)
    end
end
```
 */
export function get_shapes(object: any): unknown;
}
export namespace shape {
export namespace SHAPE_TYPE {
export namespace shape {
/**
 * Box shape type Value `1`. Shape data contains positive vector3 `dimensions` in Defold units.
 */
export const SHAPE_TYPE_BOX: unknown;
/**
 * Capsule shape type Value `2`. Shape data contains a positive numeric `diameter` and positive numeric cylindrical-section `height` in Defold units.
 */
export const SHAPE_TYPE_CAPSULE: unknown;
/**
 * Convex hull shape type Value `3`. Shape data contains a `vertices` array with at least four finite vector3 values in Defold units.
 */
export const SHAPE_TYPE_HULL: unknown;
/**
 * Triangle mesh shape type Value `4`. Shape data contains only the `type`; triangle geometry is read-only.
 */
export const SHAPE_TYPE_MESH: unknown;
/**
 * Sphere shape type Value `0`. Shape data contains a positive numeric `diameter` in Defold units.
 */
export const SHAPE_TYPE_SPHERE: unknown;
}
}/**
 * Get the owning collision object.
 * @param shape shape handle
 * @returns owning collision object
 */
export function get_collision_object(shape: any): unknown;
/**
 * Get the one-based child index.
 * @param shape shape handle
 * @returns one-based shape index
 */
export function get_index(shape: any): number;
/**
 * A non-compound collision object's only shape has no child transform, so this
function returns the identity transform for it.
 * @param shape shape handle
 * @returns local position & local rotation
 */
export function get_local_transform(shape: any): LuaMultiReturn<[vmath.vector3, vmath.quaternion]>;
/**
 * The returned table always contains `type`, one of `bullet3d.shape.SHAPE_TYPE_*`.
A sphere also contains numeric `diameter`; a box contains vector3
`dimensions`; a capsule contains numeric `diameter` and cylindrical-section
`height`; a hull contains a `vertices` array of vector3 values; and a triangle
mesh contains only `type`. Primitive and hull tables use Defold units and can
be passed to a `bullet3d.world` shape query after adding the desired `position`
and optional `rotation` fields.
 * @param shape shape handle
 * @returns typed shape geometry in Defold units
 */
export function get_shape(shape: any): unknown;
/**
 * Get the normalized Defold shape type.
 * @param shape shape handle
 * @returns collision shape type
 */
export function get_type(shape: any): unknown;
/**
 * Test whether a shape handle and its owner still exist.
 * @param shape shape handle
 * @returns validity
 */
export function is_valid(shape: any): boolean;
/**
 * A non-compound collision object's only shape has no child transform and is
rejected. The binding normalizes the supplied rotation.
 * @param shape shape handle
 * @param position finite local position
 * @param rotation finite non-zero local rotation
 */
export function set_local_transform(shape: any, position: vmath.vector3, rotation: vmath.quaternion): void;
/**
 * The table uses the same format as `get_shape`. Its `type` must match the
existing shape because changing native shape type is not supported. Primitive
dimensions must be finite and greater than zero. Hulls require at least four
finite vertices. Triangle mesh geometry cannot be changed with this function.
 * @param shape shape handle
 * @param data typed shape geometry in Defold units
 * @example Increase the dimensions of the first box shape by 50 percent for this instance:
```lua
function init(self)
    local object = bullet3d.get_collision_object("#collisionobject")
    local shape = bullet3d.collision_object.get_shape(object, 1)
    local data = bullet3d.shape.get_shape(shape)

    if data.type == bullet3d.shape.SHAPE_TYPE_BOX then
        data.dimensions = data.dimensions * 1.5
        bullet3d.shape.set_shape(shape, data)
    end
end
```
 */
export function set_shape(shape: any, data: any): void;
}
}

declare namespace bullet3d {
export namespace world {
export namespace aabb {
/**
 * lower world-space bound in Defold units
 */
export let lower: vmath.vector3;
/**
 * upper world-space bound in Defold units
 */
export let upper: vmath.vector3;
}/**
 * Casts immediately from `origin` to `origin + translation` and returns all
matching hits sorted by fraction. Translation must be non-zero.
Bullet's convex ray test normally does not report a ray whose start and end are both inside
the same convex hull. Set `filter.report_initial_overlaps = true` to perform
an exact point-overlap test at the origin and synthesize one deduplicated hit
per initially touching or overlapping object with `fraction = 0`, zero `normal`,
`point = origin`, `initial_overlap = true`, and `inside = true`. The point is
the query origin, not a surface contact. This explicitly supports the
inside-hull behavior requested by issue #5348. Fraction-zero native callbacks
and starting overlaps are suppressed when the option is false.
 * @param world world handle
 * @param origin ray origin in world space
 * @param translation non-zero ray displacement in world units
 * @param filter query filter
 * @param max_results maximum sorted hits, or zero for all
 * @returns cast results sorted by ascending fraction
 */
export function cast_ray(world: any, origin: vmath.vector3, translation: vmath.vector3, filter?: any, max_results?: number): unknown;
/**
 * Queues the same ray query as bullet3d.world.cast_ray and returns without
executing it. After the next physics step, `callback(self, hits)` receives the
cast-result array sorted by fraction. The query observes post-step world state.
It is deferred on the main thread, not executed concurrently; use it to move
work out of the current Lua call and to query the stepped state, not as a
guarantee of lower total CPU time. Queued casts for the same world share one
broadphase AABB refresh and all finish before their callbacks begin.
 * @param world world handle
 * @param origin ray origin in world space
 * @param translation non-zero ray displacement in world units
 * @param callback function called as `callback(self, hits)`
 * @param filter query filter
 * @param max_results maximum sorted hits, or zero for all
 * @example Queue a downward cast and inspect only the closest non-trigger hit:
```lua
bullet3d.world.cast_ray_async(
    bullet3d.get_world(),
    go.get_world_position(),
    vmath.vector3(0, -100, 0),
    function(self, hits)
        if hits[1] then
            print("hit", hits[1].object)
        end
    end,
    { include_triggers = false },
    1)
```
 */
export function cast_ray_async(world: any, origin: vmath.vector3, translation: vmath.vector3, callback: any, filter?: any, max_results?: number): void;
/**
 * Equivalent to bullet3d.world.cast_ray with one result, but returns the
hit table directly or `nil` on a miss.
 * @param world world handle
 * @param origin ray origin in world space
 * @param translation non-zero ray displacement in world units
 * @param filter query filter
 * @returns closest cast result, or `nil` on a miss
 * @example Cast downward and report the closest non-trigger hit:
```lua
function init(self)
    local world = bullet3d.get_world()
    local origin = go.get_world_position()
    local translation = vmath.vector3(0, -100, 0)
    local filter = { include_triggers = false }

    local hit = bullet3d.world.cast_ray_closest(
        world, origin, translation, filter)
    if hit then
        local distance = vmath.length(translation) * hit.fraction
        print("hit", hit.object, "after", distance, "units")
    end
end
```
 */
export function cast_ray_closest(world: any, origin: vmath.vector3, translation: vmath.vector3, filter?: any): unknown | undefined;
export namespace cast_result {
/**
 * fraction along the supplied translation in `[0, 1]`
 */
export let fraction: number;
/**
 * whether the hit was synthesized from an initial overlap
 */
export let initial_overlap: boolean;
/**
 * whether a synthesized ray-origin hit starts inside the object
 */
export let inside: boolean;
/**
 * outward unit surface normal
 */
export let normal: vmath.vector3;
/**
 * hit collision object
 */
export let object: unknown;
/**
 * hit point in world space and Defold units
 */
export let point: vmath.vector3;
/**
 * one-based compound child index
 */
export let shape_index_: number;
}/**
 * Sweeps the temporary shape from `shape.position` by `translation`, while
interpolating from `shape.rotation` to `shape.target_rotation`. Translation
must be non-zero. The query executes immediately and returns all matching hits
sorted by fraction. Bullet's convex sweep supports only convex query shapes.
When `filter.report_initial_overlaps` is true, an exact contact test at the
starting transform synthesizes one deduplicated hit per overlapping object
with `fraction = 0`, `point = shape.position`, zero `normal`,
`initial_overlap = true`, and `inside = false`. The point is the query-shape
origin, not a surface contact, and the result does not report penetration depth.
 * @param world world handle
 * @param shape convex query shape with optional target rotation
 * @param translation non-zero sweep displacement in world units
 * @param filter query filter
 * @param max_results maximum sorted hits, or zero for all
 * @returns cast results sorted by ascending fraction
 */
export function cast_shape(world: any, shape: any, translation: vmath.vector3, filter?: any, max_results?: number): unknown;
/**
 * Queues the same convex sweep as bullet3d.world.cast_shape and returns
without executing it. After the next physics step, `callback(self, hits)`
receives the sorted cast-result array from the post-step world state. The
operation is deferred on the main thread rather than run concurrently. All
queued casts for one world share one broadphase AABB refresh and all finish
before their callbacks begin.
 * @param world world handle
 * @param shape convex query shape with optional target rotation
 * @param translation non-zero sweep displacement in world units
 * @param callback function called as `callback(self, hits)`
 * @param filter query filter
 * @param max_results maximum sorted hits, or zero for all
 */
export function cast_shape_async(world: any, shape: any, translation: vmath.vector3, callback: any, filter?: any, max_results?: number): void;
/**
 * Equivalent to bullet3d.world.cast_shape with one result, but returns
the hit table directly or `nil` on a miss.
 * @param world world handle
 * @param shape convex query shape with optional target rotation
 * @param translation non-zero sweep displacement in world units
 * @param filter query filter
 * @returns closest cast result, or `nil` on a miss
 */
export function cast_shape_closest(world: any, shape: any, translation: vmath.vector3, filter?: any): unknown | undefined;
/**
 * Runs Bullet's discrete pair contact algorithm without changing the simulation.
Both borrowed handles must belong to `world` and must identify different
objects. The output preserves the caller's A/B order even when Bullet's
internal manifold order is reversed. Collision filters are not applied to an
explicitly selected pair.
 * @param world world handle
 * @param object_a first collision object in the world
 * @param object_b different second collision object in the world
 * @param max_results maximum number of contact points, or zero for all
 * @returns normalized contact results
 */
export function contact_pair_test(world: any, object_a: any, object_b: any, max_results?: number): unknown;
export namespace contact_result {
/**
 * signed contact distance in Defold units
 */
export let distance: number;
/**
 * unit normal pointing from object B toward object A
 */
export let normal_on_b: vmath.vector3;
/**
 * first collision object
 */
export let object_a: unknown;
/**
 * second collision object
 */
export let object_b: unknown;
/**
 * contact point on object A in world space and Defold units
 */
export let position_a: vmath.vector3;
/**
 * contact point on object B in world space and Defold units
 */
export let position_b: vmath.vector3;
}/**
 * Runs Bullet's discrete contact test between `object` and matching objects in
the same world. The supplied object is always `object_a` in returned contacts.
The borrowed collision-object handle must belong to `world`. Bullet may return
several contact points for one object pair and may include small positive
contact-margin distances.
 * @param world world handle
 * @param object collision object belonging to the world
 * @param filter filter applied to candidate `object_b` values
 * @param max_results maximum number of contact points, or zero for all
 * @returns normalized contact results
 * @example Inspect current contacts for this collision object:
```lua
function update(self, dt)
    local world = bullet3d.get_world()
    local object = bullet3d.get_collision_object("#collisionobject")
    local filter = { include_triggers = false }
    local contacts = bullet3d.world.contact_test(world, object, filter)

    for _, contact in ipairs(contacts) do
        if contact.distance < 0 then
            print("penetration", -contact.distance, "against", contact.object_b)
        end
    end
end
```
 */
export function contact_test(world: any, object: any, filter?: any, max_results?: number): unknown;
/**
 * Get the number of collision objects in the world
 * @param world world handle
 * @returns number of collision objects
 */
export function get_collision_object_count(world: any): number;
/**
 * Returns the Defold-owned collision objects currently registered in the world.
Internal or unmanaged Bullet objects without Defold ownership metadata are
not exposed.
 * @param world world handle
 * @param max_results maximum number of results, or zero for all
 * @returns array of collision-object handles
 */
export function get_collision_objects(world: any, max_results?: number): unknown;
/**
 * Get world gravity
 * @param world world handle
 * @returns gravity in Defold units per second squared
 */
export function get_gravity(world: any): vmath.vector3;
/**
 * Test whether a world handle is valid
 * @param world world handle
 * @returns `true` if the native world still exists
 */
export function is_valid(world: any): boolean;
/**
 * Finds collision objects whose Bullet broadphase bounds overlap the supplied
world-space AABB. This is intentionally a broadphase query and can include
objects whose actual collision geometry does not intersect the box. Use
bullet3d.world.overlap_point or
bullet3d.world.overlap_shape for exact narrow-phase overlap tests.
 * @param world world handle
 * @param aabb world-space bounds
 * @param filter query filter
 * @param max_results maximum number of results, or zero for all
 * @returns array of overlapping collision-object handles
 */
export function overlap_aabb(world: any, aabb: any, filter?: any, max_results?: number): unknown;
/**
 * Performs an exact narrow-phase test using a temporary zero-radius Bullet
sphere at the world-space point. A result is returned only for a contact with
signed distance less than or equal to zero, so broadphase-only false positives
are removed. Results on an exact surface follow Bullet's contact tolerance.
 * @param world world handle
 * @param point point in world space
 * @param filter query filter
 * @param max_results maximum number of results, or zero for all
 * @returns array of overlapping collision-object handles
 */
export function overlap_point(world: any, point: vmath.vector3, filter?: any, max_results?: number): unknown;
/**
 * Performs an exact Bullet contact test for a temporary sphere, box, Y-axis
capsule, or convex hull. Multiple native contact points for the same target
object are deduplicated in the returned overlap array.
 * @param world world handle
 * @param shape convex query shape
 * @param filter query filter
 * @param max_results maximum number of results, or zero for all
 * @returns array of overlapping collision-object handles
 * @example Find non-trigger objects overlapping a two-unit sphere around this game object:
```lua
function init(self)
    local world = bullet3d.get_world()
    local shape = {
        type = bullet3d.shape.SHAPE_TYPE_SPHERE,
        diameter = 2,
        position = go.get_world_position(),
    }
    local filter = { include_triggers = false }
    local overlaps = bullet3d.world.overlap_shape(world, shape, filter)

    for _, object in ipairs(overlaps) do
        print("overlap", object)
    end
end
```
 */
export function overlap_shape(world: any, shape: any, filter?: any, max_results?: number): unknown;
export namespace query_filter {
/**
 * unsigned 16-bit category bits; defaults to `65535`
 */
export let category_bits_: number;
/**
 * one collision object or an array of collision objects to exclude
 */
export let ignore_: unknown | unknown;
/**
 * whether to include objects without contact response; defaults to `true`
 */
export let include_triggers_: boolean;
/**
 * unsigned 16-bit mask bits; defaults to `65535`
 */
export let mask_bits_: number;
/**
 * whether casts synthesize fraction-zero hits for initial overlaps; defaults to `false`
 */
export let report_initial_overlaps_: boolean;
}/**
 * Bullet propagates the new value to active dynamic bodies unless they have
`bullet3d.rigid_body.BT_DISABLE_WORLD_GRAVITY` set. Such bodies retain their
custom body gravity.
 * @param world world handle
 * @param gravity finite gravity in Defold units per second squared
 * @example Set gravity for the current collection's physics world:
```lua
function init(self)
    local world = bullet3d.get_world()
    if world then
        bullet3d.world.set_gravity(world, vmath.vector3(0, -9.81, 0))
    end
end
```
 */
export function set_gravity(world: any, gravity: vmath.vector3): void;
}
}

declare namespace camera {
export namespace ORTHO_MODE {
/**
 * auto-cover orthographic zoom mode Computes zoom so the original display area covers the entire window while preserving aspect ratio. Equivalent to using max(window_width/width, window_height/height). The result is multiplied by the user-controlled orthographic zoom.
 */
export const ORTHO_MODE_AUTO_COVER: unknown;
/**
 * auto-fit orthographic zoom mode Computes zoom so the original display area (game.project width/height) fits inside the window while preserving aspect ratio. Equivalent to using min(window_width/width, window_height/height). The result is multiplied by the user-controlled orthographic zoom.
 */
export const ORTHO_MODE_AUTO_FIT: unknown;
/**
 * fixed orthographic zoom mode Uses the manually set orthographic zoom value (camera.set_orthographic_zoom).
 */
export const ORTHO_MODE_FIXED: unknown;
}/**
 * Gets the effective aspect ratio of the camera. If auto aspect ratio is enabled,
returns the aspect ratio calculated from the current render target dimensions.
Otherwise returns the manually set aspect ratio.
 * @param camera camera id
 * @returns the effective aspect ratio.
 */
export function get_aspect_ratio(camera: url | number | undefined): number;
/**
 * Returns whether auto aspect ratio is enabled. When enabled, the camera automatically
calculates aspect ratio from render target dimensions. When disabled, uses the
manually set aspect ratio value.
 * @param camera camera id
 * @returns true if auto aspect ratio is enabled
 */
export function get_auto_aspect_ratio(camera: url | number | undefined): boolean;
/**
 * This function returns a table with all the camera URLs that have been
registered in the render context.
 * @example ```lua
for k,v in pairs(camera.get_cameras()) do
    render.set_camera(v)
    render.draw(...)
    render.set_camera()
end
```
 */
export function get_cameras(): url[];
/**
 * get enabled
 * @param camera camera id
 * @returns true if the camera is enabled
 */
export function get_enabled(camera: url | number | undefined): boolean;
/**
 * get far z
 * @param camera camera id
 * @returns the far z.
 */
export function get_far_z(camera: url | number | undefined): number;
/**
 * get field of view
 * @param camera camera id
 * @returns the field of view.
 */
export function get_fov(camera: url | number | undefined): number;
/**
 * get near z
 * @param camera camera id
 * @returns the near z.
 */
export function get_near_z(camera: url | number | undefined): number;
/**
 * Gets the orthographic zoom calculated from the current window and project dimensions
in auto-fit and auto-cover modes. Returns 1.0 in fixed mode.
 * @param camera camera id
 * @returns the calculated orthographic auto zoom.
 */
export function get_orthographic_auto_zoom(camera: url | number | undefined): number;
/**
 * get orthographic zoom mode
 * @param camera camera id
 * @returns one of camera.ORTHO_MODE_FIXED, camera.ORTHO_MODE_AUTO_FIT or
camera.ORTHO_MODE_AUTO_COVER
 */
export function get_orthographic_mode(camera: url | number | undefined): unknown;
/**
 * Gets the positive user-controlled orthographic zoom multiplier. In auto-fit and auto-cover
modes, this value is multiplied with camera.get_orthographic_auto_zoom(camera).
 * @param camera camera id
 * @returns the positive zoom multiplier when the camera uses orthographic projection.
 */
export function get_orthographic_zoom(camera: url | number | undefined): number;
/**
 * get projection matrix
 * @param camera camera id
 * @returns the projection matrix.
 */
export function get_projection(camera: url | number | undefined): vmath.matrix4;
/**
 * get view matrix
 * @param camera camera id
 * @returns the view matrix.
 */
export function get_view(camera: url | number | undefined): vmath.matrix4;
/**
 * Converts a screen-space 2D point with view depth to a 3D world point.
z is the view depth in world units measured from the camera plane along the camera forward axis.
If a camera isn't specified, the last enabled camera is used.
 * @param pos Screen-space position (x, y) with z as view depth in world units
 * @param camera optional camera id
 * @returns the world coordinate
 * @example Place objects at the touch point with a random Z position, keeping them within the visible view zone.
```lua
 function on_input(self, action_id, action)
     if action_id == hash("touch") then
         if action.pressed then
             local percpective_camera = msg.url("#perspective_camera")
             local random_z = math.random(camera.get_near_z(percpective_camera) + 0.01, camera.get_far_z(percpective_camera) - 0.01)
             local world_position = camera.screen_to_world(vmath.vector3(action.screen_x, action.screen_y, random_z), percpective_camera)
             go.set_position(world_position, "/go1")
         end
     end
 end
```
 */
export function screen_to_world(pos: vmath.vector3, camera?: url | number | undefined): vmath.vector3;
/**
 * Converts 2D screen coordinates (x,y) to the 3D world-space point on the camera's near plane for that pixel.
If a camera isn't specified, the last enabled camera is used.
 * @param x X coordinate on screen.
 * @param y Y coordinate on screen.
 * @param camera optional camera id
 * @returns the world coordinate on the camera near plane
 * @example Place objects at the touch point.
```lua
 function on_input(self, action_id, action)
     if action_id == hash("touch") then
         if action.pressed then
             local world_position = camera.screen_xy_to_world(action.screen_x, action.screen_y)
             go.set_position(world_position, "/go1")
         end
     end
 end
```
 */
export function screen_xy_to_world(x: number, y: number, camera?: url | number | undefined): vmath.vector3;
/**
 * Sets the manual aspect ratio for the camera. This value is only used when
auto aspect ratio is disabled. To disable auto aspect ratio and use this
manual value, call camera.set_auto_aspect_ratio(camera, false).
 * @param camera camera id
 * @param aspect_ratio the manual aspect ratio value.
 */
export function set_aspect_ratio(camera: url | number | undefined, aspect_ratio: number): void;
/**
 * Enables or disables automatic aspect ratio calculation. When enabled (true),
the camera automatically calculates aspect ratio from render target dimensions.
When disabled (false), uses the manually set aspect ratio value.
 * @param camera camera id
 * @param auto_aspect_ratio true to enable auto aspect ratio
 */
export function set_auto_aspect_ratio(camera: url | number | undefined, auto_aspect_ratio: boolean): void;
/**
 * set far z
 * @param camera camera id
 * @param far_z the far z.
 */
export function set_far_z(camera: url | number | undefined, far_z: number): void;
/**
 * set field of view
 * @param camera camera id
 * @param fov the field of view.
 */
export function set_fov(camera: url | number | undefined, fov: number): void;
/**
 * set near z
 * @param camera camera id
 * @param near_z the near z.
 */
export function set_near_z(camera: url | number | undefined, near_z: number): void;
/**
 * set orthographic zoom mode
 * @param camera camera id
 * @param mode camera.ORTHO_MODE_FIXED, camera.ORTHO_MODE_AUTO_FIT or camera.ORTHO_MODE_AUTO_COVER
 */
export function set_orthographic_mode(camera: url | number | undefined, mode: any): void;
/**
 * Sets the positive user-controlled orthographic zoom multiplier. In auto-fit and auto-cover
modes, this value is multiplied with camera.get_orthographic_auto_zoom(camera).
 * @param camera camera id
 * @param orthographic_zoom the positive zoom multiplier when the camera uses orthographic projection.
 */
export function set_orthographic_zoom(camera: url | number | undefined, orthographic_zoom: number): void;
/**
 * Converts a 3D world position to screen-space coordinates with view depth.
Returns a vector3 where x and y are in screen pixels and z is the view depth in world units
measured from the camera plane along the camera forward axis. The returned z can be used with
camera.screen_to_world to reconstruct the world position on the same pixel ray.
If a camera isn't specified, the last enabled camera is used.
 * @param world_pos World-space position
 * @param camera optional camera id
 * @returns Screen position (x,y in pixels, z is view depth)
 * @example Convert go position into screen pisition
```lua
 go.update_world_transform("/go1")
 local world_pos = go.get_world_position("/go1")
 local screen_pos = camera.world_to_screen(world_pos)
```
 */
export function world_to_screen(world_pos: vmath.vector3, camera?: url | number | undefined): vmath.vector3;
}

declare namespace collectionfactory {
export namespace STATUS {
/**
 * The collection factory resources are loaded.
 */
export const STATUS_LOADED: unknown;
/**
 * The collection factory resources are loading.
 */
export const STATUS_LOADING: unknown;
/**
 * The collection factory resources are unloaded.
 */
export const STATUS_UNLOADED: unknown;
}/**
 * The URL identifies the collectionfactory component that should do the spawning.
Spawning is instant, but spawned game objects get their first update calls the following frame. The supplied parameters for position, rotation and scale
will be applied to the whole collection when spawned.
Script properties in the created game objects can be overridden through
a properties-parameter table. The table should contain game object ids
(hash) as keys and property tables as values to be used when initiating each
spawned game object.
See go.property for more information on script properties.
The function returns a table that contains a key for each game object
id (hash), as addressed if the collection file was top level, and the
corresponding spawned instance id (hash) as value with a unique path
prefix added to each instance.
⚠ Calling collectionfactory.create create on a collection factory that is marked as dynamic without having loaded resources
using collectionfactory.load will synchronously load and create resources which may affect application performance.
 * @param url the collection factory component to be used
 * @param position position to assign to the newly spawned collection
 * @param rotation rotation to assign to the newly spawned collection
 * @param properties table of script properties to propagate to any new game object instances
 * @param scale uniform scaling to apply to the newly spawned collection (must be greater than 0).
 * @example How to spawn a collection of game objects:
```lua
function init(self)
  -- Spawn a small group of enemies.
  local pos = vmath.vector3(100, 12.5, 0)
  local rot = vmath.quat_rotation_z(math.pi / 2)
  local scale = 0.5
  local props = {}
  props[hash("/enemy_leader")] = { health = 1000.0 }
  props[hash("/enemy_1")] = { health = 200.0 }
  props[hash("/enemy_2")] = { health = 400.0, color = hash("green") }

  local self.enemy_ids = collectionfactory.create("#enemyfactory", pos, rot, props, scale)
  -- enemy_ids now map to the spawned instance ids:
  --
  -- pprint(self.enemy_ids)
  --
  -- DEBUG:SCRIPT:
  -- {
  --   hash: [/enemy_leader] = hash: [/collection0/enemy_leader],
  --   hash: [/enemy_1] = hash: [/collection0/enemy_1],
  --   hash: [/enemy_2] = hash: [/collection0/enemy_2]
  -- }

  -- Send "attack" message to the leader. First look up its instance id.
  local leader_id = self.enemy_ids[hash("/enemy_leader")]
  msg.post(leader_id, "attack")
end
```

How to delete a spawned collection:
```lua
go.delete(self.enemy_ids)
```
 */
export function create(url: string | hash | url, position?: vmath.vector3, rotation?: vmath.quaternion, properties?: any | any, scale?: number | vmath.vector3): LuaMap<hash, hash>;
/**
 * This returns status of the collection factory.
Calling this function when the factory is not marked as dynamic loading always returns COMP_COLLECTION_FACTORY_STATUS_LOADED.
 * @param url the collection factory component to get status from
 * @returns status of the collection factory component
 */
export function get_status(url?: string | hash | url): unknown;
/**
 * Resources loaded are referenced by the collection factory component until the existing (parent) collection is destroyed or collectionfactory.unload is called.
Calling this function when the factory is not marked as dynamic loading does nothing.
 * @param url the collection factory component to load
 * @param complete_function function to call when resources are loaded.

`self`
script_instance The current script instance.
`url`
url url of the collection factory component
`result`
boolean True if resource were loaded successfully

 * @example How to load resources of a collection factory prototype.
```lua
collectionfactory.load("#factory", function(self, url, result) end)
```
 */
export function load(url?: string | hash | url, complete_function?: (this: any, url: url, result: boolean,) => void): void;
/**
 * Changes the prototype for the collection factory.
Setting the prototype to "nil" will revert back to the original prototype.
 * @param url the collection factory component
 * @param prototype the path to the new prototype, or `nil`
 * @example How to unload the previous prototypes resources, and then spawn a new collection
```lua
collectionfactory.unload("#factory") -- unload the previous resources
collectionfactory.set_prototype("#factory", "/main/levels/level1.collectionc")
local ids = collectionfactory.create("#factory", go.get_world_position(), vmath.quat())
```
 */
export function set_prototype(url?: string | hash | url, prototype?: string | undefined): void;
/**
 * This decreases the reference count for each resource loaded with collectionfactory.load. If reference is zero, the resource is destroyed.
Calling this function when the factory is not marked as dynamic loading does nothing.
 * @param url the collection factory component to unload
 * @example How to unload resources of a collection factory prototype loaded with collectionfactory.load
```lua
collectionfactory.unload("#factory")
```
 */
export function unload(url?: string | hash | url): void;
}

declare namespace collectionproxy {
export namespace RESULT {
/**
 * The collection proxy is already loaded, so its collection cannot be changed.
 */
export const RESULT_ALREADY_LOADED: unknown;
/**
 * The collection proxy is loading, so its collection cannot be changed.
 */
export const RESULT_LOADING: unknown;
/**
 * The collection proxy is not excluded from the bundle; only excluded proxies can change collections.
 */
export const RESULT_NOT_EXCLUDED: unknown;
}/**
 * return an indexed table of resources for a collection proxy where the
referenced collection has been excluded using LiveUpdate. Each entry is a
hexadecimal string that represents the data of the specific resource.
This representation corresponds with the filename for each individual
resource that is exported when you bundle an application with LiveUpdate
functionality.
 * @param collectionproxy the collectionproxy to check for resources.
 * @example ```lua
local function print_resources(self, cproxy)
    local resources = collectionproxy.get_resources(cproxy)
    for _, v in ipairs(resources) do
        print("Resource: " .. v)
    end
end
```
 */
export function get_resources(collectionproxy: url): string[];
/**
 * Loads the collection referenced by a collection proxy. The proxy is also
initialized and the callback receives `proxy_loading`, `proxy_ready`, or
`proxy_error` messages.
 * @param url the collection proxy component
 * @param options options table, currently unused
 * @param callback callback
 * @example ```lua
collectionproxy.load("#proxy", nil, function(self, message_id, message, sender)
    if message_id == hash("proxy_ready") then
        print("proxy is ready")
    elseif message_id == hash("proxy_loading") then
        print("progress", message.progress)
    elseif message_id == hash("proxy_error") then
        print("error", message.code)
    end
end)
```
 */
export function load(url: string | hash | url, options: any | undefined, callback: any): void;
export namespace load_data {
/**
 * Error code for `proxy_error`.
 */
export let code_: number;
/**
 * Loading progress from 0 to 1 for `proxy_loading`.
 */
export let progress_: number;
}/**
 * The collection should be loaded by the collection proxy.
Setting the collection to "nil" will revert it back to the original collection.
The collection proxy shouldn't be loaded and should have the 'Exclude' checkbox checked.
This functionality is designed to simplify the management of Live Update resources.
 * @param url the collection proxy component
 * @param prototype the path to the new collection, or `nil`
 * @returns collection change was successful & the failure reason
 * @example The example assume the script belongs to an instance with collection-proxy-component with id "proxy".
```lua
local ok, error = collectionproxy.set_collection("/go#collectionproxy", "/LU/3.collectionc")
 if ok then
     print("The collection has been changed to /LU/3.collectionc")
 else
     print("Error changing collection to /LU/3.collectionc ", error)
 end
 msg.post("/go#collectionproxy", "load")
 msg.post("/go#collectionproxy", "init")
 msg.post("/go#collectionproxy", "enable")
```
 */
export function set_collection(url?: string | hash | url, prototype?: string | undefined): LuaMultiReturn<[boolean, unknown]>;
}

declare namespace compute {
/**
 * Returns a table of all the shader constants in the compute program.
 * @param path The path to the resource
 * @returns Information about the shader constants.
 * @example Get the shader constants from a compute program resource
```lua
function init(self)
    local constants = compute.get_constants("/my_compute.computec")
end
```
 */
export function get_constants(path: hash | string): unknown;
/**
 * Returns a table of all the texture samplers in the compute program. This function will return all the texture samplers
that are available, even the ones that have not been specified in the compute resource.
 * @param path The path to the resource
 * @returns Information about the texture samplers.
 * @example Get the texture samplers from a compute program resource
```lua
function init(self)
    local samplers = compute.get_samplers("/my_compute.computec")
end
```
 */
export function get_samplers(path: hash | string): unknown;
/**
 * Returns a table of all the textures from the compute program.
 * @param path The path to the resource
 * @returns Information about the compute textures.
 * @example Get the textures from a compute program resource
```lua
function init(self)
    local textures = compute.get_textures("/my_compute.computec")
end
```
 */
export function get_textures(path: hash | string): unknown;
/**
 * Sets shader constants in a compute program, if the constants exist.
 * @param path The path to the resource
 * @param constants Constant options keyed by constant name. Partial updates are supported.
 * @example Set a shader constant in a compute program
```lua
function update(self)
    -- update the 'tint' constant
    compute.set_constants("/my_compute.computec", {
        tint = { value = vmath.vector4(1, 0, 0, 1) }
    })
    -- change the type of the 'view_proj' constant to CONSTANT_TYPE_USER_MATRIX4 so the renderer can set our custom data
    compute.set_constants("/my_compute.computec", {
        view_proj = { value = self.my_view_proj, type = material.CONSTANT_TYPE_USER_MATRIX4 }
    })
end
```
 */
export function set_constants(path: hash | string, constants: any | any): void;
/**
 * Sets texture samplers in a compute program, if the samplers exist. Use this function to change the settings of texture samplers.
To set actual textures that should be bound to the samplers, use the `compute.set_textures` function instead.
 * @param path The path to the resource
 * @param samplers Sampler options keyed by sampler name. Partial updates are supported.
 * @example Configures a sampler in a compute program
```lua
function init(self)
    compute.set_samplers("/my_compute.computec", {
        texture_sampler = { u_wrap = graphics.TEXTURE_WRAP_REPEAT, v_wrap = graphics.TEXTURE_WRAP_MIRRORED_REPEAT }
    })
end
```
 */
export function set_samplers(path: hash | string, samplers: any | any): void;
/**
 * Sets textures in a compute program, if the samplers exist.
 * @param path The path to the resource
 * @param textures A table keyed by sampler name with texture resources as values.
 * @example Set a texture in a compute program from a resource
```lua
go.property("my_texture", resource.texture())

function init(self)
    compute.set_textures("/my_compute.computec", {
        my_texture = self.my_texture
    })
end
```
 */
export function set_textures(path: hash | string, textures: any | any | any): void;
}

declare namespace crash {
export namespace SYSFIELD {
/**
 * android build fingerprint
 */
export const SYSFIELD_ANDROID_BUILD_FINGERPRINT: unknown;
/**
 * system device language as reported by sys.get_sys_info
 */
export const SYSFIELD_DEVICE_LANGUAGE: unknown;
/**
 * device model as reported by sys.get_sys_info
 */
export const SYSFIELD_DEVICE_MODEL: unknown;
/**
 * engine version as hash
 */
export const SYSFIELD_ENGINE_HASH: unknown;
/**
 * engine version as release number
 */
export const SYSFIELD_ENGINE_VERSION: unknown;
/**
 * system language as reported by sys.get_sys_info
 */
export const SYSFIELD_LANGUAGE: unknown;
/**
 * device manufacturer as reported by sys.get_sys_info
 */
export const SYSFIELD_MANUFACTURER: unknown;
/**
 * system name as reported by sys.get_sys_info
 */
export const SYSFIELD_SYSTEM_NAME: unknown;
/**
 * system version as reported by sys.get_sys_info
 */
export const SYSFIELD_SYSTEM_VERSION: unknown;
/**
 * system territory as reported by sys.get_sys_info
 */
export const SYSFIELD_TERRITORY: unknown;
}/**
 * The max number of sysfields.
 * @param value
 */
export const SYSFIELD_MAX: number;
/**
 * The max number of user fields.
 * @param value
 */
export const USERFIELD_MAX: number;
/**
 * The max size of a single user field.
 * @param value
 */
export const USERFIELD_SIZE: number;
/**
 * A table is returned containing the addresses of the call stack.
 * @param handle crash dump handle
 * @returns table containing the backtrace
 */
export function get_backtrace(handle: number): unknown;
/**
 * The format of read text blob is platform specific
and not guaranteed
but can be useful for manual inspection.
 * @param handle crash dump handle
 * @returns string with the platform specific data
 */
export function get_extra_data(handle: number): string;
/**
 * get all loaded modules from when the crash occured
 * @param handle crash dump handle
 */
export function get_modules(handle: number): { name: unknown; address: unknown }[];
/**
 * read signal number from a crash report
 * @param handle crash dump handle
 * @returns signal number
 */
export function get_signum(handle: number): number;
/**
 * reads a system field from a loaded crash dump
 * @param handle crash dump handle
 * @param index system field enum. Must be less than crash.SYSFIELD_MAX
 * @returns value recorded in the crash dump, or `nil` if it didn't exist
 */
export function get_sys_field(handle: number, index: any): string | undefined;
/**
 * reads user field from a loaded crash dump
 * @param handle crash dump handle
 * @param index user data slot index
 * @returns user data value recorded in the crash dump
 */
export function get_user_field(handle: number, index: any): string;
/**
 * The crash dump will be removed from disk upon a successful
load, so loading is one-shot.
 * @returns handle to the loaded dump, or `nil` if no dump was found
 */
export function load_previous(): number | undefined;
export namespace module_info {
/**
 * module load address
 */
export let address: string;
/**
 * module name
 */
export let name: string;
}/**
 * releases a previously loaded crash dump
 * @param handle handle to loaded crash dump
 */
export function release(handle: number): void;
/**
 * Crashes occuring before the path is set will be stored to a default engine location.
 * @param path file path to use
 */
export function set_file_path(path: string): void;
/**
 * Store a user value that will get written to a crash dump when
a crash occurs. This can be user id:s, breadcrumb data etc.
There are 32 slots indexed from 0. Each slot stores at most 255 characters.
 * @param index slot index. 0-indexed
 * @param value string value to store
 */
export function set_user_field(index: any, value: string): void;
/**
 * Performs the same steps as if a crash had just occured but
allows the program to continue.
The generated dump can be read by crash.load_previous
 */
export function write_dump(): void;
}

declare namespace factory {
export namespace STATUS {
/**
 * The factory resources are loaded.
 */
export const STATUS_LOADED: unknown;
/**
 * The factory resources are loading.
 */
export const STATUS_LOADING: unknown;
/**
 * The factory resources are unloaded.
 */
export const STATUS_UNLOADED: unknown;
}/**
 * The URL identifies which factory should create the game object.
If the game object is created inside of the frame (e.g. from an update callback), the game object will be created instantly, but none of its component will be updated in the same frame.
Properties defined in scripts in the created game object can be overridden through the properties-parameter below.
See go.property for more information on script properties.
⚠ Calling factory.create on a factory that is marked as dynamic without having loaded resources
using factory.load will synchronously load and create resources which may affect application performance.
 * @param url the factory that should create a game object.
 * @param position the position of the new game object, the position of the game object calling `factory.create()` is used by default, or if the value is `nil`.
 * @param rotation the rotation of the new game object, the rotation of the game object calling `factory.create()` is used by default, or if the value is `nil`.
 * @param properties the properties defined in a script attached to the new game object.
 * @param scale the scale of the new game object (must be greater than 0), the scale of the game object containing the factory is used by default, or if the value is `nil`
 * @returns the global id of the spawned game object
 * @example How to create a new game object:
```lua
function init(self)
    -- create a new game object and provide property values
    self.my_created_object = factory.create("#factory", nil, nil, {my_value = 1})
    -- communicate with the object
    msg.post(self.my_created_object, "hello")
end
```

And then let the new game object have a script attached:
```lua
go.property("my_value", 0)

function init(self)
    -- do something with self.my_value which is now one
end
```
 */
export function create(url: string | hash | url, position?: vmath.vector3, rotation?: vmath.quaternion, properties?: any | any, scale?: number | vmath.vector3): hash;
/**
 * This returns status of the factory.
Calling this function when the factory is not marked as dynamic loading always returns
factory.STATUS_LOADED.
 * @param url the factory component to get status from
 * @returns status of the factory component
 */
export function get_status(url?: string | hash | url): unknown;
/**
 * Resources are referenced by the factory component until the existing (parent) collection is destroyed or factory.unload is called.
Calling this function when the factory is not marked as dynamic loading does nothing.
 * @param url the factory component to load
 * @param complete_function function to call when resources are loaded.

`self`
script_instance The current script instance.
`url`
url url of the factory component
`result`
boolean True if resources were loaded successfully

 * @example How to load resources of a factory prototype.
```lua
factory.load("#factory", function(self, url, result) end)
```
 */
export function load(url?: string | hash | url, complete_function?: (this: any, url: url, result: boolean,) => void): void;
/**
 * Changes the prototype for the factory.
 * @param url the factory component
 * @param prototype the path to the new prototype, or `nil`
 * @example How to unload the previous prototypes resources, and then spawn a new game object
```lua
factory.unload("#factory") -- unload the previous resources
factory.set_prototype("#factory", "/main/levels/enemyA.goc")
local id = factory.create("#factory", go.get_world_position(), vmath.quat())
```
 */
export function set_prototype(url?: string | hash | url, prototype?: string | undefined): void;
/**
 * This decreases the reference count for each resource loaded with factory.load. If reference is zero, the resource is destroyed.
Calling this function when the factory is not marked as dynamic loading does nothing.
 * @param url the factory component to unload
 * @example How to unload resources of a factory prototype loaded with factory.load
```lua
factory.unload("#factory")
```
 */
export function unload(url?: string | hash | url): void;
}

declare namespace font {
/**
 * associates a TTF or OTF resource to a .fontc file.
 * @param fontc The path to the .fontc resource
 * @param font The path to the .ttf or .otf resource
 * @example ```lua
local font_hash = hash("/assets/fonts/roboto.fontc")
local ttf_hash = hash("/assets/fonts/Roboto/Roboto-Bold.ttf")
font.add_font(font_hash, ttf_hash)
```
 */
export function add_font(fontc: string | hash, font: string | hash): void;
export namespace file_info {
/**
 * path to the `.ttf` or `.otf` font file
 */
export let path: string;
/**
 * hashed font-file path
 */
export let path_hash: hash;
}/**
 * Gets information about a font, such as the associated font files
 * @param fontc The path to the .fontc resource
 */
export function get_info(fontc: string | hash): { path: hash, fonts: { path: string, path_hash: hash }[] };
export namespace info {
/**
 * associated font files
 */
export let fonts: unknown;
/**
 * path hash of the `.fontc` resource
 */
export let path: hash;
}/**
 * prepopulates the font glyph cache with generated glyphs
 * @param fontc The path to the .fontc resource
 * @param text The text to layout
 * @param callback (optional) A callback function that is called after the request is finished

`self`
script_instance The current script instance.
`request_id`
integer The request id
`result`
boolean True if request was succesful
`errstring`
string `nil` if the request was successful

 * @returns Returns the asynchronous request id
 * @example ```lua
local font_hash = hash("/assets/fonts/roboto.fontc")
font.prewarm_text(font_hash, "Some text", function (self, request_id, result, errstring)
        -- cache is warm, show the text!
    end)
```
 */
export function prewarm_text(fontc: string | hash, text: string, callback?: any): number;
/**
 * associates a TTF or OTF resource to a .fontc file
 * @param fontc The path to the .fontc resource
 * @param font The path to the .ttf or .otf resource
 * @example ```lua
local font_hash = hash("/assets/fonts/roboto.fontc")
local ttf_hash = hash("/assets/fonts/Roboto/Roboto-Bold.ttf")
font.remove_font(font_hash, ttf_hash)
```
 */
export function remove_font(fontc: string | hash, font: string | hash): void;
/**
 * Named object styles are resolved by text layouts without reshaping text.
A `link` tag uses `link` by default. Callers may select another named style,
such as `link:hover` or `link:active`, in response to input.
Font collections initially define these named styles. Each default contains
a normalized RGBA face color and no effects. Style RGB overrides the base
text color, while alpha uses the lower of the style and base text alpha.
Gradients override RGB and use the lower alpha in the same way. Inline colors
and gradients take precedence over object styles, which take precedence over
the named base style. Nested color or gradient tags override enclosing RGB
in inline markup and named style definitions. The default `link` style also
uses a solid underline, which remains when hover or active colors are applied:

`link`: `(0.10, 0.45, 0.90, 1.0)`, solid underline
`link:hover`: `(0.30, 0.65, 1.00, 1.0)`
`link:active`: `(0.05, 0.30, 0.70, 1.0)`

The definition is an opening-only sequence of rich-text tags. Tags are
implicitly closed in reverse order. Calling this function replaces the
named render properties and effects. Resource-defined decorations, such as
the default `link` underline, remain unchanged.
 * @param fontc The path to the `.fontc` resource.
 * @param name Style name, for example `link:hover`.
 * @param style Opening-only render-style markup.
 * @example ```lua
font.set_style("/fonts/ui.fontc", "link:hover",
    "<color=#66b3ff><outline color=#000000 size=1><shake amplitude=0.2>")
```
 */
export function set_style(fontc: string | hash, name: string, style: string): void;
}

declare namespace go {
export namespace EASING {
/**
 * in-back
 */
export const EASING_INBACK: unknown;
/**
 * in-bounce
 */
export const EASING_INBOUNCE: unknown;
/**
 * in-circlic
 */
export const EASING_INCIRC: unknown;
/**
 * in-cubic
 */
export const EASING_INCUBIC: unknown;
/**
 * in-elastic
 */
export const EASING_INELASTIC: unknown;
/**
 * in-exponential
 */
export const EASING_INEXPO: unknown;
/**
 * in-out-back
 */
export const EASING_INOUTBACK: unknown;
/**
 * in-out-bounce
 */
export const EASING_INOUTBOUNCE: unknown;
/**
 * in-out-circlic
 */
export const EASING_INOUTCIRC: unknown;
/**
 * in-out-cubic
 */
export const EASING_INOUTCUBIC: unknown;
/**
 * in-out-elastic
 */
export const EASING_INOUTELASTIC: unknown;
/**
 * in-out-exponential
 */
export const EASING_INOUTEXPO: unknown;
/**
 * in-out-quadratic
 */
export const EASING_INOUTQUAD: unknown;
/**
 * in-out-quartic
 */
export const EASING_INOUTQUART: unknown;
/**
 * in-out-quintic
 */
export const EASING_INOUTQUINT: unknown;
/**
 * in-out-sine
 */
export const EASING_INOUTSINE: unknown;
/**
 * in-quadratic
 */
export const EASING_INQUAD: unknown;
/**
 * in-quartic
 */
export const EASING_INQUART: unknown;
/**
 * in-quintic
 */
export const EASING_INQUINT: unknown;
/**
 * in-sine
 */
export const EASING_INSINE: unknown;
/**
 * linear interpolation
 */
export const EASING_LINEAR: unknown;
/**
 * out-back
 */
export const EASING_OUTBACK: unknown;
/**
 * out-bounce
 */
export const EASING_OUTBOUNCE: unknown;
/**
 * out-circlic
 */
export const EASING_OUTCIRC: unknown;
/**
 * out-cubic
 */
export const EASING_OUTCUBIC: unknown;
/**
 * out-elastic
 */
export const EASING_OUTELASTIC: unknown;
/**
 * out-exponential
 */
export const EASING_OUTEXPO: unknown;
/**
 * out-in-back
 */
export const EASING_OUTINBACK: unknown;
/**
 * out-in-bounce
 */
export const EASING_OUTINBOUNCE: unknown;
/**
 * out-in-circlic
 */
export const EASING_OUTINCIRC: unknown;
/**
 * out-in-cubic
 */
export const EASING_OUTINCUBIC: unknown;
/**
 * out-in-elastic
 */
export const EASING_OUTINELASTIC: unknown;
/**
 * out-in-exponential
 */
export const EASING_OUTINEXPO: unknown;
/**
 * out-in-quadratic
 */
export const EASING_OUTINQUAD: unknown;
/**
 * out-in-quartic
 */
export const EASING_OUTINQUART: unknown;
/**
 * out-in-quintic
 */
export const EASING_OUTINQUINT: unknown;
/**
 * out-in-sine
 */
export const EASING_OUTINSINE: unknown;
/**
 * out-quadratic
 */
export const EASING_OUTQUAD: unknown;
/**
 * out-quartic
 */
export const EASING_OUTQUART: unknown;
/**
 * out-quintic
 */
export const EASING_OUTQUINT: unknown;
/**
 * out-sine
 */
export const EASING_OUTSINE: unknown;
}export namespace PLAYBACK {
/**
 * loop backward
 */
export const PLAYBACK_LOOP_BACKWARD: unknown;
/**
 * loop forward
 */
export const PLAYBACK_LOOP_FORWARD: unknown;
/**
 * ping pong loop
 */
export const PLAYBACK_LOOP_PINGPONG: unknown;
/**
 * no playback
 */
export const PLAYBACK_NONE: unknown;
/**
 * once backward
 */
export const PLAYBACK_ONCE_BACKWARD: unknown;
/**
 * once forward
 */
export const PLAYBACK_ONCE_FORWARD: unknown;
/**
 * once ping pong
 */
export const PLAYBACK_ONCE_PINGPONG: unknown;
}export namespace action {
/**
 * Accelerometer x value, when present.
 */
export let acc_x_: number;
/**
 * Accelerometer y value, when present.
 */
export let acc_y_: number;
/**
 * Accelerometer z value, when present.
 */
export let acc_z_: number;
/**
 * Change in the pointer x-coordinate; absent for gamepad, key, text, and accelerometer input.
 */
export let dx_: number;
/**
 * Change in the pointer y-coordinate; absent for gamepad, key, text, and accelerometer input.
 */
export let dy_: number;
/**
 * Index of the gamepad that provided the input.
 */
export let gamepad_: number;
/**
 * Axis values, supplied only for raw gamepad input.
 */
export let gamepad_axis_: unknown;
/**
 * Button values, supplied only for raw gamepad input.
 */
export let gamepad_buttons_: unknown;
/**
 * SDL-compatible guid, supplied with a gamepad-connected action.
 */
export let gamepad_guid_: string;
/**
 * Parsed guid information, supplied with a gamepad-connected action.
 */
export let gamepad_guid_info_: unknown;
/**
 * Hat values, supplied only for raw gamepad input.
 */
export let gamepad_hats_: unknown;
/**
 * Name of a connected gamepad.
 */
export let gamepad_name_: string;
/**
 * Whether the input originated from an unknown or unmapped gamepad.
 */
export let gamepad_unknown_: boolean;
/**
 * Whether the input was pressed this frame; absent for pointer movement, accelerometer samples, and text input.
 */
export let pressed_: boolean;
/**
 * Whether the input was released this frame; absent for pointer movement, accelerometer samples, and text input.
 */
export let released_: boolean;
/**
 * Whether the input was repeated this frame; absent for pointer movement, accelerometer samples, and text input.
 */
export let repeated_: boolean;
/**
 * Change in the pointer x-coordinate in screen space; absent for gamepad, key, text, and accelerometer input.
 */
export let screen_dx_: number;
/**
 * Change in the pointer y-coordinate in screen space; absent for gamepad, key, text, and accelerometer input.
 */
export let screen_dy_: number;
/**
 * Pointer x-coordinate in screen space; absent for gamepad, key, text, and accelerometer input.
 */
export let screen_x_: number;
/**
 * Pointer y-coordinate in screen space; absent for gamepad, key, text, and accelerometer input.
 */
export let screen_y_: number;
/**
 * Input device category: `hash("keyboard")`, `hash("text")`, `hash("mouse")`, `hash("touch")`, `hash("gamepad")`, or `hash("accelerometer")`.
 */
export let source: hash;
/**
 * Text entered by a text action, or the current sequence for marked-text composition such as Japanese Kana.
 */
export let text_: string;
/**
 * Touch inputs, one entry per finger.
 */
export let touch_: unknown;
/**
 * Id of the user associated with the controller.
 */
export let userid_: number;
/**
 * Amount of input, usually 1 for buttons or between 0 and 1 for analogue input; absent for pointer movement, accelerometer samples, and text input.
 */
export let value_: number;
/**
 * Pointer x-coordinate; absent for gamepad, key, text, and accelerometer input.
 */
export let x_: number;
/**
 * Pointer y-coordinate; absent for gamepad, key, text, and accelerometer input.
 */
export let y_: number;
}/**
 * This is only supported for numerical properties. If the node property is already being
animated, that animation will be canceled and replaced by the new one.
If a `complete_function` (lua function) is specified, that function will be called when the animation has completed.
By starting a new animation in that function, several animations can be sequenced together. See the examples for more information.
⚠ If you call `go.animate()` from a game object's `final()` function,
any passed `complete_function` will be ignored and never called upon animation completion.
See the properties guide for which properties can be animated and the animation guide for how
them.
 * @param url url of the game object or component having the property
 * @param property id of the property to animate
 * @param playback playback mode of the animation

`go.PLAYBACK_ONCE_FORWARD`
`go.PLAYBACK_ONCE_BACKWARD`
`go.PLAYBACK_ONCE_PINGPONG`
`go.PLAYBACK_LOOP_FORWARD`
`go.PLAYBACK_LOOP_BACKWARD`
`go.PLAYBACK_LOOP_PINGPONG`

 * @param to target property value
 * @param easing easing to use during animation. Either specify a constant, see the animation guide for a complete list, or a vmath.vector with a curve
 * @param duration duration of the animation in seconds
 * @param delay delay before the animation starts in seconds
 * @param complete_function optional function to call when the animation has completed

`self`

script_instance The current script instance.

`url`

url The game object or component instance for which the property is animated.

`property`

hash The id of the animated property.


 * @example Animate the position of a game object to x = 10 during 1 second, then y = 20 during 1 second:
```lua
local function x_done(self, url, property)
    go.animate(go.get_id(), "position.y", go.PLAYBACK_ONCE_FORWARD, 20, go.EASING_LINEAR, 1)
end

function init(self)
    go.animate(go.get_id(), "position.x", go.PLAYBACK_ONCE_FORWARD, 10, go.EASING_LINEAR, 1, 0, x_done)
end
```

Animate the y position of a game object using a crazy custom easing curve:
```lua
local values = { 0, 0, 0, 0, 0, 0, 0, 0,
                 1, 1, 1, 1, 1, 1, 1, 1,
                 0, 0, 0, 0, 0, 0, 0, 0,
                 1, 1, 1, 1, 1, 1, 1, 1,
                 0, 0, 0, 0, 0, 0, 0, 0,
                 1, 1, 1, 1, 1, 1, 1, 1,
                 0, 0, 0, 0, 0, 0, 0, 0,
                 1, 1, 1, 1, 1, 1, 1, 1 }
local vec = vmath.vector(values)
go.animate("go", "position.y", go.PLAYBACK_LOOP_PINGPONG, 100, vec, 2.0)
```
 */
export function animate(url: string | hash | url, property: string | hash, playback: any, to: number | vmath.vector3 | vmath.vector4 | vmath.quaternion, easing: number | vmath.vector3 | vmath.vector4 | vmath.quaternion | ReturnType<typeof vmath.vector>, duration: number, delay?: number, complete_function?: any): void;
/**
 * By calling this function, all or specified stored property animations of the game object or component will be canceled.
See the properties guide for which properties can be animated and the animation guide for how to animate them.
 * @param url url of the game object or component
 * @param property optional id of the property to cancel
 * @example Cancel the animation of the position of a game object:
```lua
go.cancel_animations(go.get_id(), "position")
```

Cancel all property animations of the current game object:
```lua
go.cancel_animations(".")
```

Cancel all property animations of the sprite component of the current game object:
```lua
go.cancel_animations("#sprite")
```
 */
export function cancel_animations(url: string | hash | url, property?: string | hash): void;
/**
 * Delete one or more game objects identified by id. Deletion is asynchronous meaning that
the game object(s) are scheduled for deletion which will happen at the end of the current
frame. Note that game objects scheduled for deletion will be counted against
`max_instances` in "game.project" until they are actually removed.
⚠ Deleting a game object containing a particle FX component emitting particles will not immediately stop the particle FX from emitting particles. You need to manually stop the particle FX using `particlefx.stop()`.
⚠ Deleting a game object containing a sound component that is playing will not immediately stop the sound from playing. You need to manually stop the sound using `sound.stop()`.
 * @param id optional id or table of id's of the instance(s) to delete, the instance of the calling script is deleted by default
 * @param recursive optional boolean, set to true to recursively delete child hiearchy in child to parent order
 * @example This example demonstrates how to delete game objects
```lua
-- Delete the script game object
go.delete()
-- Delete a game object with the id "my_game_object".
local id = go.get_id("my_game_object") -- retrieve the id of the game object to be deleted
go.delete(id)
-- Delete a list of game objects.
local ids = { hash("/my_object_1"), hash("/my_object_2"), hash("/my_object_3") }
go.delete(ids)
```

This example demonstrates how to delete a game objects and their children (child to parent order)
```lua
-- Delete the script game object and it's children
go.delete(true)
-- Delete a game object with the id "my_game_object" and it's children.
local id = go.get_id("my_game_object") -- retrieve the id of the game object to be deleted
go.delete(id, true)
-- Delete a list of game objects and their children.
local ids = { hash("/my_object_1"), hash("/my_object_2"), hash("/my_object_3") }
go.delete(ids, true)
```
 */
export function delete_(id?: string | hash | url | any | hash | any, recursive?: boolean): void;
export {delete_ as delete};
/**
 * This function can check for game objects in any collection by specifying
the collection name in the URL.
 * @param url url of the game object to check
 * @returns true if the game object exists
 * @example Check if game object "my_game_object" exists in the current collection
```lua
go.exists("/my_game_object")
```

Check if game object exists in another collection
```lua
go.exists("other_collection:/my_game_object")
```
 */
export function exists(url: string | hash | url): boolean;
/**
 * This is a callback-function, which is called by the engine when a script component is finalized (destroyed). It can
be used to e.g. take some last action, report the finalization to other game object instances, delete spawned objects
or release user input focus (see release_input_focus).
 * @param this script instance used for storing state
 * @example ```lua
function final(self)
    -- report finalization
    msg.post("my_friend_instance", "im_dead", {my_stats = self.some_value})
end
```
 */
export function final(this: any): void;
/**
 * This is a callback-function, which is called by the engine at fixed intervals to update the state of a script
component. The function will be called if 'Fixed Update Frequency' is enabled in the Engine section of game.project.
It can for instance be used to update game logic with the physics simulation if using a fixed timestep for the
physics (enabled by ticking 'Use Fixed Timestep' in the Physics section of game.project).
 * @param this script instance used for storing state
 * @param dt the time-step of the frame update
 */
export function fixed_update(this: any, dt: number): void;
export namespace gamepad_guid_info {
/**
 * Bus used to communicate with the device.
 */
export let bus: number;
/**
 * SDL CRC16 signature.
 */
export let crc: number;
/**
 * USB product id.
 */
export let product: number;
/**
 * USB vendor id.
 */
export let vendor: number;
/**
 * Device or firmware version.
 */
export let version: number;
}/**
 * gets a named property of the specified game object or component
 * @param url url of the game object or component having the property
 * @param property id of the property to retrieve
 * @param options optional property access options
 * @example Get a property "speed" from a script "player", the property must be declared in the player-script:
```lua
go.property("speed", 50)
```

Then in the calling script (assumed to belong to the same game object, but does not have to):
```lua
local speed = go.get("#player", "speed")
```

Get a value in a material property array
```lua
-- get the first vector4 in the array: example[0] (the glsl indices are 0-based)
go.get(url, "example", {index=1})

-- get the last vector4 in the array: example[15] (the glsl indices are 0-based)
go.get(url, "example", {index=16})

-- get an element of a vector4 in the array: example[0].x (the glsl indices are 0-based)
go.get(url, "example.x", {index=1})
```

Getting all values in a material property array as a table
```lua
-- get all vector4's in the constant array
go.get(url, "example")
-- result: { vector4, vector4, ... }

-- get all elements of the vector4's from an array
go.get(url, "example.x")
-- result: { number1, number2, ... }
```

Get a named property
```lua
-- get the resource of a certain gui font
local font_hash = go.get("#gui", "fonts", {key = "system_font_BIG"})
```

Get a property from a sub-component, using the "keys" options table
```lua
-- Addressing the first level of a component:
go.get("#particlefx", "material", { keys = { "cone_emitter" } })
```

Get a property into a deeper sub-hierarchy (if the component supports it).
```lua
-- Note: There is currently no component that supports this, but a custom component could.
go.get("#my_component", "some_property", { keys = { "root", "child_node" } })
```
 */
export function get(url: string | hash | url, property: string | hash, options?: any): unknown;
/**
 * Returns or constructs an instance identifier. The instance id is a hash
of the absolute path to the instance.

If `path` is specified, it can either be absolute or relative to the instance of the calling script.
If `path` is not specified, the id of the game object instance the script is attached to will be returned.

 * @param path path of the instance for which to return the id
 * @returns instance id
 * @example For the instance with path ```lua
/my_sub_collection/my_instance```, the following calls are equivalent:
```lua
local id = go.get_id() -- no path, defaults to the instance containing the calling script
print(id) --> hash: [/my_sub_collection/my_instance]

local id = go.get_id("/my_sub_collection/my_instance") -- absolute path
print(id) --> hash: [/my_sub_collection/my_instance]

local id = go.get_id("my_instance") -- relative path
print(id) --> hash: [/my_sub_collection/my_instance]
```
 */
export function get_id(path?: string): hash;
/**
 * Get the parent for a game object instance.
 * @param id optional id of the game object instance to get parent for, defaults to the instance containing the calling script
 * @returns parent instance or `nil`
 * @example Get parent of the instance containing the calling script:
```lua
local parent_id = go.get_parent()
```

Get parent of the instance with id "x":
```lua
local parent_id = go.get_parent("x")
```
 */
export function get_parent(id?: string | hash | url): hash | undefined;
/**
 * The position is relative the parent (if any). Use go.get_world_position to retrieve the global world position.
 * @param id optional id of the game object instance to get the position for, by default the instance of the calling script
 * @returns instance position
 * @example Get the position of the game object instance the script is attached to:
```lua
local p = go.get_position()
```

Get the position of another game object instance "my_gameobject":
```lua
local pos = go.get_position("my_gameobject")
```
 */
export function get_position(id?: string | hash | url): vmath.vector3;
/**
 * The rotation is relative to the parent (if any). Use go.get_world_rotation to retrieve the global world rotation.
 * @param id optional id of the game object instance to get the rotation for, by default the instance of the calling script
 * @returns instance rotation
 * @example Get the rotation of the game object instance the script is attached to:
```lua
local r = go.get_rotation()
```

Get the rotation of another game object instance with id "x":
```lua
local r = go.get_rotation("x")
```
 */
export function get_rotation(id?: string | hash | url): vmath.quaternion;
/**
 * The scale is relative the parent (if any). Use go.get_world_scale to retrieve the global world 3D scale factor.
 * @param id optional id of the game object instance to get the scale for, by default the instance of the calling script
 * @returns instance scale factor
 * @example Get the scale of the game object instance the script is attached to:
```lua
local s = go.get_scale()
```

Get the scale of another game object instance with id "x":
```lua
local s = go.get_scale("x")
```
 */
export function get_scale(id?: string | hash | url): vmath.vector3;
/**
 * The uniform scale is relative the parent (if any). If the underlying scale vector is non-uniform the min element of the vector is returned as the uniform scale factor.
 * @param id optional id of the game object instance to get the uniform scale for, by default the instance of the calling script
 * @returns uniform instance scale factor
 * @example Get the scale of the game object instance the script is attached to:
```lua
local s = go.get_scale_uniform()
```

Get the uniform scale of another game object instance with id "x":
```lua
local s = go.get_scale_uniform("x")
```
 */
export function get_scale_uniform(id?: string | hash | url): number;
/**
 * The function will return the world position calculated at the end of the previous frame.
To recalculate it within the current frame, use go.update_world_transform on the instance before calling this.
Use go.get_position to retrieve the position relative to the parent.
 * @param id optional id of the game object instance to get the world position for, by default the instance of the calling script
 * @returns instance world position
 * @example Get the world position of the game object instance the script is attached to:
```lua
local p = go.get_world_position()
```

Get the world position of another game object instance with id "x":
```lua
local p = go.get_world_position("x")
```
 */
export function get_world_position(id?: string | hash | url): vmath.vector3;
/**
 * The function will return the world rotation calculated at the end of the previous frame.
To recalculate it within the current frame, use go.update_world_transform on the instance before calling this.
Use go.get_rotation to retrieve the rotation relative to the parent.
 * @param id optional id of the game object instance to get the world rotation for, by default the instance of the calling script
 * @returns instance world rotation
 * @example Get the world rotation of the game object instance the script is attached to:
```lua
local r = go.get_world_rotation()
```

Get the world rotation of another game object instance with id "x":
```lua
local r = go.get_world_rotation("x")
```
 */
export function get_world_rotation(id?: string | hash | url): vmath.quaternion;
/**
 * The function will return the world 3D scale factor calculated at the end of the previous frame.
To recalculate it within the current frame, use go.update_world_transform on the instance before calling this.
Use go.get_scale to retrieve the 3D scale factor relative to the parent.
This vector is derived by decomposing the transformation matrix and should be used with care.
For most cases it should be fine to use go.get_world_scale_uniform instead.
 * @param id optional id of the game object instance to get the world scale for, by default the instance of the calling script
 * @returns instance world 3D scale factor
 * @example Get the world 3D scale of the game object instance the script is attached to:
```lua
local s = go.get_world_scale()
```

Get the world scale of another game object instance "x":
```lua
local s = go.get_world_scale("x")
```
 */
export function get_world_scale(id?: string | hash | url): vmath.vector3;
/**
 * The function will return the world scale factor calculated at the end of the previous frame.
To recalculate it within the current frame, use go.update_world_transform on the instance before calling this.
Use go.get_scale_uniform to retrieve the scale factor relative to the parent.
 * @param id optional id of the game object instance to get the world scale for, by default the instance of the calling script
 * @returns instance world scale factor
 * @example Get the world scale of the game object instance the script is attached to:
```lua
local s = go.get_world_scale_uniform()
```

Get the world scale of another game object instance with id "x":
```lua
local s = go.get_world_scale_uniform("x")
```
 */
export function get_world_scale_uniform(id?: string | hash | url): number;
/**
 * The function will return the world transform matrix calculated at the end of the previous frame.
To recalculate it within the current frame, use go.update_world_transform on the instance before calling this.
 * @param id optional id of the game object instance to get the world transform for, by default the instance of the calling script
 * @returns instance world transform
 * @example Get the world transform of the game object instance the script is attached to:
```lua
local m = go.get_world_transform()
```

Get the world transform of another game object instance with id "x":
```lua
local m = go.get_world_transform("x")
```
 */
export function get_world_transform(id?: string | hash | url): vmath.matrix4;
/**
 * This is a callback-function, which is called by the engine when a script component is initialized. It can be used
to set the initial state of the script.
 * @param this script instance used for storing state
 * @example ```lua
function init(self)
    -- set up useful data
    self.my_value = 1
end
```
 */
export function init(this: any): void;
/**
 * This is a callback-function, which is called by the engine at the end of the frame to update the state of a script
component. Use it to make final adjustments to the game object instance.
 * @param this script instance used for storing state
 * @param dt the time-step of the frame update
 */
export function late_update(this: any, dt: number): void;
/**
 * This is a callback-function, which is called by the engine when user input is sent to the game object instance of the script.
It can be used to take action on the input, e.g. move the instance according to the input.
For an instance to obtain user input, it must first acquire input focus
through the message `acquire_input_focus`.
Any instance that has obtained input will be put on top of an
input stack. Input is sent to all listeners on the stack until the
end of stack is reached, or a listener returns `true`
to signal that it wants input to be consumed.
See the documentation of acquire_input_focus for more
information.
 * @param this script instance used for storing state
 * @param action_id id of the received input action, as mapped in the input_binding-file, or `nil` for pointer movement and accelerometer samples; check `action.source` to distinguish them
 * @param action input data for the action
 * @returns optional boolean to signal if the input should be consumed (not passed on to others) or not, default is false
 * @example This example demonstrates how a game object instance can be moved as a response to user input.
```lua
function init(self)
    -- acquire input focus
    msg.post(".", "acquire_input_focus")
    -- maximum speed the instance can be moved
    self.max_speed = 2
    -- velocity of the instance, initially zero
    self.velocity = vmath.vector3()
end

function update(self, dt)
    -- move the instance
    go.set_position(go.get_position() + dt * self.velocity)
end

function on_input(self, action_id, action)
    -- check for movement input
    if action_id == hash("right") then
        if action.released then -- reset velocity if input was released
            self.velocity = vmath.vector3()
        else -- update velocity
            self.velocity = vmath.vector3(action.value * self.max_speed, 0, 0)
        end
    end
end
```
 */
export function on_input(this: any, action_id: hash | undefined, action: any): boolean | undefined;
/**
 * This is a callback-function, which is called by the engine whenever a message has been sent to the script component.
It can be used to take action on the message, e.g. send a response back to the sender of the message.
The `message` parameter is a table containing the message data. If the message is sent from the engine, the
documentation of the message specifies which data is supplied.
 * @param this script instance used for storing state
 * @param message_id id of the received message
 * @param message a table containing the message data
 * @param sender address of the sender
 * @example This example demonstrates how a game object instance, called "a", can communicate with another instance, called "b". It
is assumed that both script components of the instances has id "script".
Script of instance "a":
```lua
function init(self)
    -- let b know about some important data
    msg.post("b#script", "my_data", {important_value = 1})
end
```

Script of instance "b":
```lua
function init(self)
    -- store the url of instance "a" for later use, by specifying nil as socket we
    -- automatically use our own socket
    self.a_url = msg.url(nil, go.get_id("a"), "script")
end

function on_message(self, message_id, message, sender)
    -- check message and sender
    if message_id == hash("my_data") and sender == self.a_url then
        -- use the data in some way
        self.important_value = message.important_value
    end
end
```
 */
export function on_message(this: any, message_id: hash, message: any, sender: url): void;
/**
 * This is a callback-function, which is called by the engine when the script component is reloaded, e.g. from the editor.
It can be used for live development, e.g. to tweak constants or set up the state properly for the instance.
 * @param this script instance used for storing state
 * @example This example demonstrates how to tweak the speed of a game object instance that is moved on user input.
```lua
function init(self)
    -- acquire input focus
    msg.post(".", "acquire_input_focus")
    -- maximum speed the instance can be moved, this value is tweaked in the on_reload function below
    self.max_speed = 2
    -- velocity of the instance, initially zero
    self.velocity = vmath.vector3()
end

function update(self, dt)
    -- move the instance
    go.set_position(go.get_position() + dt * self.velocity)
end

function on_input(self, action_id, action)
    -- check for movement input
    if action_id == hash("right") then
        if action.released then -- reset velocity if input was released
            self.velocity = vmath.vector3()
        else -- update velocity
            self.velocity = vmath.vector3(action.value * self.max_speed, 0, 0)
        end
    end
end

function on_reload(self)
    -- edit this value and reload the script component
    self.max_speed = 100
end
```
 */
export function on_reload(this: any): void;
/**
 * This function defines a property which can then be used in the script through the self-reference.
The properties defined this way are automatically exposed in the editor in game objects and collections which use the script.
Note that you can only use this function outside any callback-functions like init and update.
 * @param name the id of the property
 * @param value default value of the property. In the case of a url, only the empty constructor msg.url() is allowed. In the case of a resource one of the resource constructors (eg resource.atlas(), resource.font() etc) is expected.
 * @example This example demonstrates how to define a property called "health" in a script.
The health is decreased whenever someone sends a message called "take_damage" to the script.
```lua
go.property("health", 100)

function init(self)
    -- prints 100 to the output
    print(self.health)
end

function on_message(self, message_id, message, sender)
    if message_id == hash("take_damage") then
        self.health = self.health - message.damage
        print("Ouch! My health is now: " .. self.health)
    end
end
```

Text properties can contain UTF-8 and newline characters:
```lua
go.property("player_name", "Player One")
go.property("dialogue", "First line\nSecond line")
```
 */
export function property(name: string, value: number | hash | string | url | vmath.vector3 | vmath.vector4 | vmath.quaternion | any | boolean): void;
export namespace property_options {
/**
 * Index into an array property, starting at one.
 */
export let index_: number;
/**
 * Name of an internal property.
 */
export let key_: hash;
/**
 * Internal component resources identified by key, such as particle FX emitters.
 */
export let keys_: unknown;
}/**
 * sets a named property of the specified game object or component, or a material constant
 * @param url url of the game object or component having the property
 * @param property id of the property to set
 * @param value the value to set
 * @param options optional property access options
 * @example Set a property "speed" of a script "player", the property must be declared in the player-script:
```lua
go.property("speed", 50)
```

Then in the calling script (assumed to belong to the same game object, but does not have to):
```lua
go.set("#player", "speed", 100)
```

Set a vector4 in a material property array
```lua
-- set the first vector4 in the array: example[0] = v (the glsl indices are 0-based)
go.set(url, "example", vmath.vector4(1,1,1,1), {index=1})

-- set the last vector4 in the array: example[15] = v (the glsl indices are 0-based)
go.set(url, "example", vmath.vector4(2,2,2,2), {index=16})

-- set an element of a vector4 in the array: example[0].x = 7 (the glsl indices are 0-based)
go.set(url, "example.x", 7, {index=1})
```

Set a material property array by a table of vector4
```lua
-- set the first two vector4's in the array
-- if the array has more than two elements in the array they will not be set
go.set(url, "example", { vmath.vector4(1,1,1,1), vmath.vector4(2,2,2,2) })
```

Set a named property
```lua
go.property("big_font", resource.font())

function init(self)
    go.set("#gui", "fonts", self.big_font, {key = "system_font_BIG"})
end
```

Set a property on a sub-component, using the "keys" options table
```lua
go.property("my_material", resource.material)
function init(self)
    go.set("#particlefx", "material", self.my_material, { keys = { "cone_emitter" } })
end
```

Set a property in a deeper sub-hierarchy (if the component supports it).
```lua
-- Note: There is currently no component that supports this, but a custom component could.
go.set("#my_component", "some_property", some_value, { keys = { "root", "child_node" } })
```
 */
export function set(url: string | hash | url, property: string | hash, value: number | boolean | hash | string | url | vmath.vector3 | vmath.vector4 | vmath.quaternion | any, options?: any): void;
/**
 * Sets the parent for a game object instance. This means that the instance will exist in the geometrical space of its parent,
like a basic transformation hierarchy or scene graph. If no parent is specified, the instance will be detached from any parent and exist in world
space.
This function will generate a `set_parent` message. It is not until the message has been processed that the change actually takes effect. This
typically happens later in the same frame or the beginning of the next frame. Refer to the manual to learn how messages are processed by the
engine.
 * @param id optional id of the game object instance to set parent for, defaults to the instance containing the calling script
 * @param parent_id optional id of the new parent game object, defaults to detaching game object from its parent
 * @param keep_world_transform optional boolean, set to true to maintain the world transform when changing spaces. Defaults to false.
 * @example Attach myself to another instance "my_parent":
```lua
go.set_parent(go.get_id(),go.get_id("my_parent"))
```

Attach an instance "my_instance" to another instance "my_parent":
```lua
go.set_parent(go.get_id("my_instance"),go.get_id("my_parent"))
```

Detach an instance "my_instance" from its parent (if any):
```lua
go.set_parent(go.get_id("my_instance"))
```
 */
export function set_parent(id?: string | hash | url, parent_id?: string | hash | url, keep_world_transform?: boolean): void;
/**
 * The position is relative to the parent (if any). The global world position cannot be manually set.
 * @param position position to set
 * @param id optional id of the game object instance to set the position for, by default the instance of the calling script
 * @example Set the position of the game object instance the script is attached to:
```lua
local p = ...
go.set_position(p)
```

Set the position of another game object instance with id "x":
```lua
local p = ...
go.set_position(p, "x")
```
 */
export function set_position(position: vmath.vector3, id?: string | hash | url): void;
/**
 * The rotation is relative to the parent (if any). The global world rotation cannot be manually set.
 * @param rotation rotation to set
 * @param id optional id of the game object instance to get the rotation for, by default the instance of the calling script
 * @example Set the rotation of the game object instance the script is attached to:
```lua
local r = ...
go.set_rotation(r)
```

Set the rotation of another game object instance with id "x":
```lua
local r = ...
go.set_rotation(r, "x")
```
 */
export function set_rotation(rotation: vmath.quaternion, id?: string | hash | url): void;
/**
 * The scale factor is relative to the parent (if any). The global world scale factor cannot be manually set.
⚠ See manual to know how physics affected when setting scale from this function.
 * @param scale vector or uniform scale factor, must be greater than 0
 * @param id optional id of the game object instance to get the scale for, by default the instance of the calling script
 * @example Set the scale of the game object instance the script is attached to:
```lua
local s = vmath.vector3(2.0, 1.0, 1.0)
go.set_scale(s)
```

Set the scale of another game object instance with id "obj_id":
```lua
local s = 1.2
go.set_scale(s, "obj_id")
```
 */
export function set_scale(scale: number | vmath.vector3, id?: string | hash | url): void;
/**
 * The scale factor is relative to the parent (if any). The global world scale factor cannot be manually set.
⚠ See manual to know how physics affected when setting scale from this function.
 * @param scale vector or uniform scale factor, must be greater than 0
 * @param id optional id of the game object instance to get the scale for, by default the instance of the calling script
 * @example Set the scale of the game object instance the script is attached to:
```lua
local s = vmath.vector3(2.0, 1.0, 5.0)
go.set_scale_xy(s) -- z will not be set here, only x and y
```

Set the scale of another game object instance with id "obj_id":
```lua
local s = 1.2
go.set_scale_xy(s, "obj_id") -- z will not be set here, only x and y
```
 */
export function set_scale_xy(scale: number | vmath.vector3, id?: string | hash | url): void;
export namespace touch {
/**
 * Change in the touch x-coordinate.
 */
export let dx: number;
/**
 * Change in the touch y-coordinate.
 */
export let dy: number;
/**
 * Identifier for the touch during its lifetime.
 */
export let id: number;
/**
 * Whether the finger was pressed this frame.
 */
export let pressed: boolean;
/**
 * Whether the finger was released this frame.
 */
export let released: boolean;
/**
 * Change in the touch x-coordinate in screen space.
 */
export let screen_dx: number;
/**
 * Change in the touch y-coordinate in screen space.
 */
export let screen_dy: number;
/**
 * Touch x-coordinate in screen space.
 */
export let screen_x: number;
/**
 * Touch y-coordinate in screen space.
 */
export let screen_y: number;
/**
 * Number of taps, such as one for a single tap and two for a double tap.
 */
export let tap_count: number;
/**
 * Touch x-coordinate.
 */
export let x: number;
/**
 * Touch y-coordinate.
 */
export let y: number;
}/**
 * This is a callback-function, which is called by the engine every frame to update the state of a script component.
It can be used to perform any kind of game related tasks, e.g. moving the game object instance.
 * @param this script instance used for storing state
 * @param dt the time-step of the frame update
 * @example This example demonstrates how to move a game object instance through the script component:
```lua
function init(self)
    -- set initial velocity to be 1 along world x-axis
    self.my_velocity = vmath.vector3(1, 0, 0)
end

function update(self, dt)
    -- move the game object instance
    go.set_position(go.get_position() + dt * self.my_velocity)
end
```
 */
export function update(this: any, dt: number): void;
/**
 * Recalculates and updates the cached world transform immediately for the target instance
and its ancestors (parent chain up to the collection root). Descendants (children) are
not updated by this function.
If no id is provided, the instance of the calling script is used.
⚠ Use this after changing local transform mid-frame when you need the
new world transform right away (e.g. before end-of-frame updates). Note that child
instances will still have last-frame world transforms until the regular update.
 * @param id optional id of the game object instance to update
 * @example Update this game object's world transform:
```lua
go.update_world_transform()
```

Update another game object's world transform:
```lua
go.update_world_transform("/other")
```
 */
export function update_world_transform(id?: string | hash | url): void;
/**
 * ⚠ The function uses world transformation calculated at the end of previous frame.
 * @param position position which need to be converted
 * @param url url of the game object which coordinate system convert to
 * @returns converted position
 * @example Convert position of "test" game object into coordinate space of "child" object.
```lua
  local test_pos = go.get_world_position("/test")
  local child_pos = go.get_world_position("/child")
  local new_position = go.world_to_local_position(test_pos, "/child")
```
 */
export function world_to_local_position(position: vmath.vector3, url: string | hash | url): vmath.vector3;
/**
 * ⚠ The function uses world transformation calculated at the end of previous frame.
 * @param transformation transformation which need to be converted
 * @param url url of the game object which coordinate system convert to
 * @returns converted transformation
 * @example Convert transformation of "test" game object into coordinate space of "child" object.
```lua
   local test_transform = go.get_world_transform("/test")
   local child_transform = go.get_world_transform("/child")
   local result_transform = go.world_to_local_transform(test_transform, "/child")
```
 */
export function world_to_local_transform(transformation: vmath.matrix4, url: string | hash | url): vmath.matrix4;
}declare namespace go {
export type final = (this: any) => void;
export type fixed_update = (this: any, dt: number) => void;
export type init = (this: any) => void;
export type input_message = {
		value?: number;
		pressed?: boolean;
		released?: boolean;
		repeated?: boolean;
		x?: number;
		y?: number;
		screen_x?: number;
		screen_y?: number;
		dx?: number;
		dy?: number;
		screen_dx?: number;
		screen_dy?: number;
		gamepad?: number;
		touch?: touch_input[];
	};
export type late_update = (this: any, dt: number) => void;
export type on_input = (this: any, action_id: hash, action: go.input_message) => void;
export type on_message = (this: any, message_id: hash, message: object, sender: url) => void;
export type on_reload = (this: any) => void;
export type touch_input = {
		id: number;
		pressed: boolean;
		released: boolean;
		tap_count: number;
		x: number;
		y: number;
		dx: number;
		dy: number;
		acc_x?: number;
		acc_y?: number;
		acc_z?: number;
	};
export type update = (this: any, dt: number) => void;
}

declare namespace graphics {
export namespace BLEND_EQUATION {
export const BLEND_EQUATION_ADD: unknown;
export const BLEND_EQUATION_MAX: unknown;
export const BLEND_EQUATION_MIN: unknown;
export const BLEND_EQUATION_REVERSE_SUBTRACT: unknown;
export const BLEND_EQUATION_SUBTRACT: unknown;
}export namespace BLEND_FACTOR {
/**
 * constant blend alpha for every component
 */
export const BLEND_FACTOR_CONSTANT_ALPHA: unknown;
/**
 * constant blend color
 */
export const BLEND_FACTOR_CONSTANT_COLOR: unknown;
/**
 * destination alpha for every component
 */
export const BLEND_FACTOR_DST_ALPHA: unknown;
/**
 * destination color
 */
export const BLEND_FACTOR_DST_COLOR: unknown;
/**
 * one for every component
 */
export const BLEND_FACTOR_ONE: unknown;
/**
 * one minus the constant blend alpha for every component
 */
export const BLEND_FACTOR_ONE_MINUS_CONSTANT_ALPHA: unknown;
/**
 * one minus the constant blend color
 */
export const BLEND_FACTOR_ONE_MINUS_CONSTANT_COLOR: unknown;
/**
 * one minus the destination alpha for every component
 */
export const BLEND_FACTOR_ONE_MINUS_DST_ALPHA: unknown;
/**
 * one minus the destination color
 */
export const BLEND_FACTOR_ONE_MINUS_DST_COLOR: unknown;
/**
 * one minus the source alpha for every component
 */
export const BLEND_FACTOR_ONE_MINUS_SRC_ALPHA: unknown;
/**
 * one minus the source color
 */
export const BLEND_FACTOR_ONE_MINUS_SRC_COLOR: unknown;
/**
 * source alpha for every component
 */
export const BLEND_FACTOR_SRC_ALPHA: unknown;
/**
 * minimum of source alpha and one minus destination alpha for color, and one for alpha
 */
export const BLEND_FACTOR_SRC_ALPHA_SATURATE: unknown;
/**
 * source color
 */
export const BLEND_FACTOR_SRC_COLOR: unknown;
/**
 * zero for every component
 */
export const BLEND_FACTOR_ZERO: unknown;
}export namespace BUFFER_TYPE {
/**
 * first color attachment
 */
export const BUFFER_TYPE_COLOR0_BIT: unknown;
/**
 * second color attachment; may be nil if multiple render targets are unsupported
 */
export const BUFFER_TYPE_COLOR1_BIT: unknown | undefined;
/**
 * third color attachment; may be nil if multiple render targets are unsupported
 */
export const BUFFER_TYPE_COLOR2_BIT: unknown | undefined;
/**
 * fourth color attachment; may be nil if multiple render targets are unsupported
 */
export const BUFFER_TYPE_COLOR3_BIT: unknown | undefined;
/**
 * depth attachment
 */
export const BUFFER_TYPE_DEPTH_BIT: unknown;
/**
 * stencil attachment
 */
export const BUFFER_TYPE_STENCIL_BIT: unknown;
}export namespace COMPARE_FUNC {
/**
 * always passes
 */
export const COMPARE_FUNC_ALWAYS: unknown;
/**
 * passes when the values are equal
 */
export const COMPARE_FUNC_EQUAL: unknown;
/**
 * passes when the incoming value is greater than or equal to the stored value
 */
export const COMPARE_FUNC_GEQUAL: unknown;
/**
 * passes when the incoming value is greater than the stored value
 */
export const COMPARE_FUNC_GREATER: unknown;
/**
 * passes when the incoming value is less than or equal to the stored value
 */
export const COMPARE_FUNC_LEQUAL: unknown;
/**
 * passes when the incoming value is less than the stored value
 */
export const COMPARE_FUNC_LESS: unknown;
/**
 * never passes
 */
export const COMPARE_FUNC_NEVER: unknown;
/**
 * passes when the values are not equal
 */
export const COMPARE_FUNC_NOTEQUAL: unknown;
}export namespace COMPRESSION_TYPE {
export const COMPRESSION_TYPE_BASIS_ETC1S: unknown;
export const COMPRESSION_TYPE_BASIS_UASTC: unknown;
export const COMPRESSION_TYPE_DEFAULT: unknown;
export const COMPRESSION_TYPE_WEBP: unknown;
export const COMPRESSION_TYPE_WEBP_LOSSY: unknown;
}export namespace CONTEXT_FEATURE {
/**
 * Context feature flag indicating support for 3D (volume) textures.
 */
export const CONTEXT_FEATURE_3D_TEXTURES: unknown;
/**
 * Context feature flag indicating support for ASTC compressed 2D array textures. Some WebGL/GLES drivers fail array texture ASTC uploads while 2D ASTC works.
 */
export const CONTEXT_FEATURE_ASTC_ARRAY_TEXTURES: unknown;
/**
 * Context feature flag indicating backbuffer readback support for the current surface. On WebGPU, availability is established when the surface is configured.
 */
export const CONTEXT_FEATURE_BACKBUFFER_READBACK: unknown;
/**
 * Context feature flag indicating support for BC (S3TC/RGTC/BPTC) compressed 2D array and 3D textures. WebGL2 forbids these compressed families on array/3D targets while allowing them on 2D.
 */
export const CONTEXT_FEATURE_BC_ARRAY_TEXTURES: unknown;
/**
 * Context feature flag indicating support for min/max blend equations. Requires GLES3+ or EXT_blend_minmax.
 */
export const CONTEXT_FEATURE_BLEND_EQUATION_MIN_MAX: unknown;
/**
 * Context feature flag indicating support for compute shaders.
 */
export const CONTEXT_FEATURE_COMPUTE_SHADER: unknown;
/**
 * Context feature flag indicating support for hardware instancing.
 */
export const CONTEXT_FEATURE_INSTANCING: unknown;
/**
 * Context feature flag indicating support for rendering to multiple color targets simultaneously.
 */
export const CONTEXT_FEATURE_MULTI_TARGET_RENDERING: unknown;
/**
 * Context feature flag indicating support for storage buffers.
 */
export const CONTEXT_FEATURE_STORAGE_BUFFER: unknown;
/**
 * Context feature flag indicating support for texture arrays.
 */
export const CONTEXT_FEATURE_TEXTURE_ARRAY: unknown;
/**
 * Context feature flag indicating support for vertical sync (vsync).
 */
export const CONTEXT_FEATURE_VSYNC: unknown;
}export namespace COORDINATE_SPACE {
/**
 * Default vertex attribute coordinate space.
 */
export const COORDINATE_SPACE_DEFAULT: unknown;
/**
 * Local vertex attribute coordinate space.
 */
export const COORDINATE_SPACE_LOCAL: unknown;
/**
 * World vertex attribute coordinate space.
 */
export const COORDINATE_SPACE_WORLD: unknown;
}export namespace CUBEMAP_FACE {
export const CUBEMAP_FACE_NEGATIVE_X: unknown;
export const CUBEMAP_FACE_NEGATIVE_Y: unknown;
export const CUBEMAP_FACE_NEGATIVE_Z: unknown;
export const CUBEMAP_FACE_POSITIVE_X: unknown;
export const CUBEMAP_FACE_POSITIVE_Y: unknown;
export const CUBEMAP_FACE_POSITIVE_Z: unknown;
}export namespace DATA_TYPE {
/**
 * Signed 8-bit vertex attribute data.
 */
export const DATA_TYPE_BYTE: unknown;
/**
 * 32-bit floating-point vertex attribute data.
 */
export const DATA_TYPE_FLOAT: unknown;
/**
 * Signed 32-bit vertex attribute data.
 */
export const DATA_TYPE_INT: unknown;
/**
 * Signed 16-bit vertex attribute data.
 */
export const DATA_TYPE_SHORT: unknown;
/**
 * Unsigned 8-bit vertex attribute data.
 */
export const DATA_TYPE_UNSIGNED_BYTE: unknown;
/**
 * Unsigned 32-bit vertex attribute data.
 */
export const DATA_TYPE_UNSIGNED_INT: unknown;
/**
 * Unsigned 16-bit vertex attribute data.
 */
export const DATA_TYPE_UNSIGNED_SHORT: unknown;
}export namespace FACE_TYPE {
/**
 * back-facing polygons
 */
export const FACE_TYPE_BACK: unknown;
/**
 * front-facing polygons
 */
export const FACE_TYPE_FRONT: unknown;
/**
 * both front- and back-facing polygons
 */
export const FACE_TYPE_FRONT_AND_BACK: unknown;
}export namespace SEMANTIC_TYPE {
/**
 * Bone-index vertex attribute.
 */
export const SEMANTIC_TYPE_BONE_INDICES: unknown;
/**
 * Bone-weight vertex attribute.
 */
export const SEMANTIC_TYPE_BONE_WEIGHTS: unknown;
/**
 * Color vertex attribute.
 */
export const SEMANTIC_TYPE_COLOR: unknown;
/**
 * Morph-target-weight vertex attribute.
 */
export const SEMANTIC_TYPE_MORPH_TARGET_WEIGHTS: unknown;
/**
 * Vertex attribute without a predefined semantic.
 */
export const SEMANTIC_TYPE_NONE: unknown;
/**
 * Normal vertex attribute.
 */
export const SEMANTIC_TYPE_NORMAL: unknown;
/**
 * Normal-matrix vertex attribute.
 */
export const SEMANTIC_TYPE_NORMAL_MATRIX: unknown;
/**
 * Texture page-index vertex attribute.
 */
export const SEMANTIC_TYPE_PAGE_INDEX: unknown;
/**
 * Position vertex attribute.
 */
export const SEMANTIC_TYPE_POSITION: unknown;
/**
 * Tangent vertex attribute.
 */
export const SEMANTIC_TYPE_TANGENT: unknown;
/**
 * Texture-coordinate vertex attribute.
 */
export const SEMANTIC_TYPE_TEXCOORD: unknown;
/**
 * 2D texture-transform vertex attribute.
 */
export const SEMANTIC_TYPE_TEXTURE_TRANSFORM_2D: unknown;
/**
 * World-matrix vertex attribute.
 */
export const SEMANTIC_TYPE_WORLD_MATRIX: unknown;
}export namespace STATE {
export const STATE_ALPHA_TEST: unknown;
export const STATE_ALPHA_TEST_SUPPORTED: unknown;
export const STATE_BLEND: unknown;
export const STATE_CULL_FACE: unknown;
export const STATE_DEPTH_TEST: unknown;
export const STATE_POLYGON_OFFSET_FILL: unknown;
export const STATE_SCISSOR_TEST: unknown;
export const STATE_STENCIL_TEST: unknown;
}export namespace STENCIL_OP {
/**
 * decrement and clamp at zero
 */
export const STENCIL_OP_DECR: unknown;
/**
 * decrement and wrap zero to the maximum unsigned value
 */
export const STENCIL_OP_DECR_WRAP: unknown;
/**
 * increment and clamp at the maximum unsigned value
 */
export const STENCIL_OP_INCR: unknown;
/**
 * increment and wrap the maximum unsigned value to zero
 */
export const STENCIL_OP_INCR_WRAP: unknown;
/**
 * bitwise invert
 */
export const STENCIL_OP_INVERT: unknown;
/**
 * keep the current value
 */
export const STENCIL_OP_KEEP: unknown;
/**
 * replace with the reference value from render.set_stencil_func
 */
export const STENCIL_OP_REPLACE: unknown;
/**
 * set to zero
 */
export const STENCIL_OP_ZERO: unknown;
}export namespace TEXTURE_FILTER {
export const TEXTURE_FILTER_DEFAULT: unknown;
export const TEXTURE_FILTER_LINEAR: unknown;
export const TEXTURE_FILTER_LINEAR_MIPMAP_LINEAR: unknown;
export const TEXTURE_FILTER_LINEAR_MIPMAP_NEAREST: unknown;
export const TEXTURE_FILTER_NEAREST: unknown;
export const TEXTURE_FILTER_NEAREST_MIPMAP_LINEAR: unknown;
export const TEXTURE_FILTER_NEAREST_MIPMAP_NEAREST: unknown;
}export namespace TEXTURE_FORMAT {
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_BGRA8U: unknown | undefined;
export const TEXTURE_FORMAT_DEPTH: unknown;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_LUMINANCE: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_LUMINANCE_ALPHA: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_R16F: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_R32F: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_R32UI: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RG16F: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RG32F: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGB: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGB16F: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGB32F: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGBA: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGBA16F: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGBA32F: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGBA32UI: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGBA_16BPP: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGBA_ASTC_4X4: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGBA_BC3: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGBA_BC7: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGBA_ETC2: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGBA_PVRTC_2BPPV1: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGBA_PVRTC_4BPPV1: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGB_16BPP: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGB_BC1: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGB_ETC1: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGB_PVRTC_2BPPV1: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RGB_PVRTC_4BPPV1: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RG_BC5: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_RG_ETC2: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_R_BC4: unknown | undefined;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_FORMAT_R_ETC2: unknown | undefined;
export const TEXTURE_FORMAT_STENCIL: unknown;
}export namespace TEXTURE_TYPE {
export const TEXTURE_TYPE_2D: unknown;
export const TEXTURE_TYPE_2D_ARRAY: unknown;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_TYPE_3D: unknown | undefined;
export const TEXTURE_TYPE_CUBE_MAP: unknown;
export const TEXTURE_TYPE_IMAGE_2D: unknown;
/**
 * May be nil if the graphics driver doesn't support it
 */
export const TEXTURE_TYPE_IMAGE_3D: unknown | undefined;
}export namespace TEXTURE_USAGE_FLAG {
export const TEXTURE_USAGE_FLAG_COLOR: unknown;
export const TEXTURE_USAGE_FLAG_INPUT: unknown;
export const TEXTURE_USAGE_FLAG_MEMORYLESS: unknown;
export const TEXTURE_USAGE_FLAG_SAMPLE: unknown;
export const TEXTURE_USAGE_FLAG_STORAGE: unknown;
}export namespace TEXTURE_WRAP {
export const TEXTURE_WRAP_CLAMP_TO_BORDER: unknown;
export const TEXTURE_WRAP_CLAMP_TO_EDGE: unknown;
export const TEXTURE_WRAP_MIRRORED_REPEAT: unknown;
export const TEXTURE_WRAP_REPEAT: unknown;
}export namespace adapter_info {
/**
 * Driver-reported extension names.
 */
export let extensions: unknown;
/**
 * Adapter family name.
 */
export let family: string;
/**
 * Supported optional context features.
 */
export let features: unknown;
/**
 * Hardware and driver limits.
 */
export let limits: unknown;
/**
 * Adapter API major version.
 */
export let version_major: number;
/**
 * Adapter API minor version.
 */
export let version_minor: number;
}export namespace adapter_limits {
/**
 * Maximum number of simultaneous color attachments.
 */
export let max_color_attachments: number;
/**
 * Maximum shared memory per compute workgroup in bytes.
 */
export let max_compute_shared_memory_size: number;
/**
 * Maximum invocations per compute workgroup.
 */
export let max_compute_workgroup_invocations: number;
/**
 * Maximum compute workgroup size on the X axis.
 */
export let max_compute_workgroup_size_x: number;
/**
 * Maximum compute workgroup size on the Y axis.
 */
export let max_compute_workgroup_size_y: number;
/**
 * Maximum compute workgroup size on the Z axis.
 */
export let max_compute_workgroup_size_z: number;
/**
 * Maximum framebuffer height in pixels.
 */
export let max_framebuffer_height: number;
/**
 * Maximum framebuffer width in pixels.
 */
export let max_framebuffer_width: number;
/**
 * Maximum number of texture samplers per shader stage.
 */
export let max_samplers_per_stage: number;
/**
 * Maximum bindable storage-buffer range in bytes.
 */
export let max_storage_buffer_range: number;
/**
 * Maximum number of array texture layers.
 */
export let max_texture_array_layers: number;
/**
 * Maximum 2D texture dimension in texels.
 */
export let max_texture_size_2d: number;
/**
 * Maximum 3D texture dimension in texels.
 */
export let max_texture_size_3d: number;
/**
 * Maximum cube-map face dimension in texels.
 */
export let max_texture_size_cube: number;
/**
 * Maximum number of sampled textures per shader stage.
 */
export let max_textures_per_stage: number;
/**
 * Maximum bindable uniform-buffer range in bytes.
 */
export let max_uniform_buffer_range: number;
/**
 * Maximum number of vertex attributes.
 */
export let max_vertex_attributes: number;
/**
 * Maximum number of vertex-buffer bindings.
 */
export let max_vertex_buffers: number;
}/**
 * Returns a table describing the active graphics context: the adapter family,
its hardware limits, the list of driver-reported extensions, and the set of
optional context features supported by the backend.
 * @returns information about the active graphics adapter and context
 */
export function get_adapter_info(): unknown;
/**
 * get the list of graphics adapters that have been registered with the engine
 * @returns array of adapter family name strings (e.g. "opengl", "vulkan", "webgpu")
 */
export function get_engine_adapters(): unknown;
}

declare namespace gui {
export namespace ADJUST {
/**
 * fit adjust mode Adjust mode is used when the screen resolution differs from the project settings. The fit mode ensures that the entire node is visible in the adjusted gui scene.
 */
export const ADJUST_FIT: unknown;
/**
 * stretch adjust mode Adjust mode is used when the screen resolution differs from the project settings. The stretch mode ensures that the node is displayed as is in the adjusted gui scene, which might scale it non-uniformally.
 */
export const ADJUST_STRETCH: unknown;
/**
 * zoom adjust mode Adjust mode is used when the screen resolution differs from the project settings. The zoom mode ensures that the node fills its entire area and might make the node exceed it.
 */
export const ADJUST_ZOOM: unknown;
}export namespace ANCHOR {
/**
 * bottom y-anchor
 */
export const ANCHOR_BOTTOM: unknown;
/**
 * left x-anchor
 */
export const ANCHOR_LEFT: unknown;
/**
 * no anchor
 */
export const ANCHOR_NONE: unknown;
/**
 * right x-anchor
 */
export const ANCHOR_RIGHT: unknown;
/**
 * top y-anchor
 */
export const ANCHOR_TOP: unknown;
}export namespace BLEND {
/**
 * additive blending
 */
export const BLEND_ADD: unknown;
/**
 * additive alpha blending
 */
export const BLEND_ADD_ALPHA: unknown;
/**
 * alpha blending
 */
export const BLEND_ALPHA: unknown;
/**
 * multiply blending
 */
export const BLEND_MULT: unknown;
/**
 * screen blending
 */
export const BLEND_SCREEN: unknown;
}export namespace CLIPPING_MODE {
/**
 * clipping mode none
 */
export const CLIPPING_MODE_NONE: unknown;
/**
 * clipping mode stencil
 */
export const CLIPPING_MODE_STENCIL: unknown;
}export namespace EASING {
/**
 * in-back
 */
export const EASING_INBACK: unknown;
/**
 * in-bounce
 */
export const EASING_INBOUNCE: unknown;
/**
 * in-circlic
 */
export const EASING_INCIRC: unknown;
/**
 * in-cubic
 */
export const EASING_INCUBIC: unknown;
/**
 * in-elastic
 */
export const EASING_INELASTIC: unknown;
/**
 * in-exponential
 */
export const EASING_INEXPO: unknown;
/**
 * in-out-back
 */
export const EASING_INOUTBACK: unknown;
/**
 * in-out-bounce
 */
export const EASING_INOUTBOUNCE: unknown;
/**
 * in-out-circlic
 */
export const EASING_INOUTCIRC: unknown;
/**
 * in-out-cubic
 */
export const EASING_INOUTCUBIC: unknown;
/**
 * in-out-elastic
 */
export const EASING_INOUTELASTIC: unknown;
/**
 * in-out-exponential
 */
export const EASING_INOUTEXPO: unknown;
/**
 * in-out-quadratic
 */
export const EASING_INOUTQUAD: unknown;
/**
 * in-out-quartic
 */
export const EASING_INOUTQUART: unknown;
/**
 * in-out-quintic
 */
export const EASING_INOUTQUINT: unknown;
/**
 * in-out-sine
 */
export const EASING_INOUTSINE: unknown;
/**
 * in-quadratic
 */
export const EASING_INQUAD: unknown;
/**
 * in-quartic
 */
export const EASING_INQUART: unknown;
/**
 * in-quintic
 */
export const EASING_INQUINT: unknown;
/**
 * in-sine
 */
export const EASING_INSINE: unknown;
/**
 * linear interpolation
 */
export const EASING_LINEAR: unknown;
/**
 * out-back
 */
export const EASING_OUTBACK: unknown;
/**
 * out-bounce
 */
export const EASING_OUTBOUNCE: unknown;
/**
 * out-circlic
 */
export const EASING_OUTCIRC: unknown;
/**
 * out-cubic
 */
export const EASING_OUTCUBIC: unknown;
/**
 * out-elastic
 */
export const EASING_OUTELASTIC: unknown;
/**
 * out-exponential
 */
export const EASING_OUTEXPO: unknown;
/**
 * out-in-back
 */
export const EASING_OUTINBACK: unknown;
/**
 * out-in-bounce
 */
export const EASING_OUTINBOUNCE: unknown;
/**
 * out-in-circlic
 */
export const EASING_OUTINCIRC: unknown;
/**
 * out-in-cubic
 */
export const EASING_OUTINCUBIC: unknown;
/**
 * out-in-elastic
 */
export const EASING_OUTINELASTIC: unknown;
/**
 * out-in-exponential
 */
export const EASING_OUTINEXPO: unknown;
/**
 * out-in-quadratic
 */
export const EASING_OUTINQUAD: unknown;
/**
 * out-in-quartic
 */
export const EASING_OUTINQUART: unknown;
/**
 * out-in-quintic
 */
export const EASING_OUTINQUINT: unknown;
/**
 * out-in-sine
 */
export const EASING_OUTINSINE: unknown;
/**
 * out-quadratic
 */
export const EASING_OUTQUAD: unknown;
/**
 * out-quartic
 */
export const EASING_OUTQUART: unknown;
/**
 * out-quintic
 */
export const EASING_OUTQUINT: unknown;
/**
 * out-sine
 */
export const EASING_OUTSINE: unknown;
}export namespace KEYBOARD_TYPE {
/**
 * default keyboard
 */
export const KEYBOARD_TYPE_DEFAULT: unknown;
/**
 * email keyboard
 */
export const KEYBOARD_TYPE_EMAIL: unknown;
/**
 * number input keyboard
 */
export const KEYBOARD_TYPE_NUMBER_PAD: unknown;
/**
 * password keyboard
 */
export const KEYBOARD_TYPE_PASSWORD: unknown;
}export namespace PIEBOUNDS {
/**
 * elliptical pie node bounds
 */
export const PIEBOUNDS_ELLIPSE: unknown;
/**
 * rectangular pie node bounds
 */
export const PIEBOUNDS_RECTANGLE: unknown;
}export namespace PIVOT {
/**
 * center pivot
 */
export const PIVOT_CENTER: unknown;
/**
 * east pivot
 */
export const PIVOT_E: unknown;
/**
 * north pivot
 */
export const PIVOT_N: unknown;
/**
 * north-east pivot
 */
export const PIVOT_NE: unknown;
/**
 * north-west pivot
 */
export const PIVOT_NW: unknown;
/**
 * south pivot
 */
export const PIVOT_S: unknown;
/**
 * south-east pivot
 */
export const PIVOT_SE: unknown;
/**
 * south-west pivot
 */
export const PIVOT_SW: unknown;
/**
 * west pivot
 */
export const PIVOT_W: unknown;
}export namespace PLAYBACK {
/**
 * loop backward
 */
export const PLAYBACK_LOOP_BACKWARD: unknown;
/**
 * loop forward
 */
export const PLAYBACK_LOOP_FORWARD: unknown;
/**
 * ping pong loop
 */
export const PLAYBACK_LOOP_PINGPONG: unknown;
/**
 * once backward
 */
export const PLAYBACK_ONCE_BACKWARD: unknown;
/**
 * once forward
 */
export const PLAYBACK_ONCE_FORWARD: unknown;
/**
 * once forward and then backward
 */
export const PLAYBACK_ONCE_PINGPONG: unknown;
}export namespace PROP {
/**
 * color property
 */
export const PROP_COLOR: unknown;
/**
 * euler property
 */
export const PROP_EULER: unknown;
/**
 * fill_angle property
 */
export const PROP_FILL_ANGLE: unknown;
/**
 * inner_radius property
 */
export const PROP_INNER_RADIUS: unknown;
/**
 * leading property
 */
export const PROP_LEADING: unknown;
/**
 * outline color property
 */
export const PROP_OUTLINE: unknown;
/**
 * position property
 */
export const PROP_POSITION: unknown;
/**
 * rotation property
 */
export const PROP_ROTATION: unknown;
/**
 * scale property
 */
export const PROP_SCALE: unknown;
/**
 * shadow color property
 */
export const PROP_SHADOW: unknown;
/**
 * size property
 */
export const PROP_SIZE: unknown;
/**
 * slice9 property
 */
export const PROP_SLICE9: unknown;
/**
 * tracking property
 */
export const PROP_TRACKING: unknown;
}export namespace RESULT {
/**
 * data error The provided data is not in the expected format or is in some other way incorrect, for instance the image data provided to gui.new_texture().
 */
export const RESULT_DATA_ERROR: unknown;
/**
 * out of resource The system is out of resources, for instance when trying to create a new texture using gui.new_texture().
 */
export const RESULT_OUT_OF_RESOURCES: unknown;
/**
 * texture already exists The texture id already exists when trying to use gui.new_texture().
 */
export const RESULT_TEXTURE_ALREADY_EXISTS: unknown;
}export namespace SAFE_AREA {
/**
 * both sides safe area Safe area mode that applies insets on all edges.
 */
export const SAFE_AREA_BOTH: unknown;
/**
 * long side safe area Safe area mode that applies insets only on the long edges.
 */
export const SAFE_AREA_LONG: unknown;
/**
 * no safe area Safe area mode that ignores safe area insets.
 */
export const SAFE_AREA_NONE: unknown;
/**
 * short side safe area Safe area mode that applies insets only on the short edges.
 */
export const SAFE_AREA_SHORT: unknown;
}export namespace SIZE_MODE {
/**
 * automatic size mode The size of the node is determined by the currently assigned texture.
 */
export const SIZE_MODE_AUTO: unknown;
/**
 * manual size mode The size of the node is determined by the size set in the editor, the constructor or by gui.set_size()
 */
export const SIZE_MODE_MANUAL: unknown;
}export namespace TYPE {
/**
 * box type
 */
export const TYPE_BOX: unknown;
/**
 * custom type
 */
export const TYPE_CUSTOM: unknown;
/**
 * particlefx type
 */
export const TYPE_PARTICLEFX: unknown;
/**
 * pie type
 */
export const TYPE_PIE: unknown;
/**
 * text type
 */
export const TYPE_TEXT: unknown;
}/**
 * This starts an animation of a node property according to the specified parameters.
If the node property is already being animated, that animation will be canceled and
replaced by the new one. Note however that several different node properties
can be animated simultaneously. Use `gui.cancel_animations` to stop the animation
before it has completed.
Composite properties of type vector3, vector4 or quaternion
also expose their sub-components (x, y, z and w).
You can address the components individually by suffixing the name with a dot '.'
and the name of the component.
For instance, `"position.x"` (the position x coordinate) or `"color.w"`
(the color alpha value).
If a `complete_function` (Lua function) is specified, that function will be called
when the animation has completed.
By starting a new animation in that function, several animations can be sequenced
together. See the examples below for more information.
 * @param node node to animate
 * @param property property to animate; each gui.PROP member equals its corresponding property name string
 * @param to target property value
 * @param easing easing to use during animation.
     Either specify one of the `gui.EASING_*` constants or provide a
     vector with a custom curve. See the animation guide for more information.
 * @param duration duration of the animation in seconds.
 * @param delay delay before the animation starts in seconds.
 * @param complete_function function to call when the
     animation has completed
 * @param playback playback mode
 * @example How to start a simple color animation, where the node fades in to white during 0.5 seconds:
```lua
gui.set_color(node, vmath.vector4(0, 0, 0, 0)) -- node is fully transparent
gui.animate(node, gui.PROP_COLOR, vmath.vector4(1, 1, 1, 1), gui.EASING_INOUTQUAD, 0.5) -- start animation
```

How to start a sequenced animation where the node fades in to white during 0.5 seconds, stays visible for 2 seconds and then fades out:
```lua
local function on_animation_done(self, node)
    -- fade out node, but wait 2 seconds before the animation starts
    gui.animate(node, gui.PROP_COLOR, vmath.vector4(0, 0, 0, 0), gui.EASING_OUTQUAD, 0.5, 2.0)
end

function init(self)
    -- fetch the node we want to animate
    local my_node = gui.get_node("my_node")
    -- node is initially set to fully transparent
    gui.set_color(my_node, vmath.vector4(0, 0, 0, 0))
    -- animate the node immediately and call on_animation_done when the animation has completed
    gui.animate(my_node, gui.PROP_COLOR, vmath.vector4(1, 1, 1, 1), gui.EASING_INOUTQUAD, 0.5, 0.0, on_animation_done)
end
```

How to animate a node's y position using a crazy custom easing curve:
```lua
function init(self)
    local values = { 0, 0, 0, 0, 0, 0, 0, 0,
                     1, 1, 1, 1, 1, 1, 1, 1,
                     0, 0, 0, 0, 0, 0, 0, 0,
                     1, 1, 1, 1, 1, 1, 1, 1,
                     0, 0, 0, 0, 0, 0, 0, 0,
                     1, 1, 1, 1, 1, 1, 1, 1,
                     0, 0, 0, 0, 0, 0, 0, 0,
                     1, 1, 1, 1, 1, 1, 1, 1 }
    local vec = vmath.vector(values)
    local node = gui.get_node("box")
    gui.animate(node, "position.y", 100, vec, 4.0, 0, nil, gui.PLAYBACK_LOOP_PINGPONG)
end
```
 */
export function animate(node: node, property: string | hash | any, to: number | vmath.vector3 | vmath.vector4 | vmath.quaternion, easing: number | vmath.vector3 | vmath.vector4 | vmath.quaternion | ReturnType<typeof vmath.vector>, duration: number, delay?: number, complete_function?: (this: any, node: node,) => void, playback?: any): void;
/**
 * If one or more animations of the specified node is currently running (started by `gui.animate`), they will immediately be canceled.
 * @param node node that should have its animation canceled
 * @param property optional property for which the animation should be canceled

`"position"`
`"rotation"`
`"euler"`
`"scale"`
`"color"`
`"outline"`
`"shadow"`
`"size"`
`"fill_angle"` (pie)
`"inner_radius"` (pie)
`"leading"` (text)
`"tracking"` (text)
`"slice9"` (slice9)

 * @example Start an animation of the position property of a node, then cancel parts of
the animation:
```lua
local node = gui.get_node("my_node")
-- animate to new position
local pos = vmath.vector3(100, 100, 0)
gui.animate(node, "position", pos, go.EASING_LINEAR, 2)
...
-- cancel animation of the x component.
gui.cancel_animations(node, "position.x")
```

Cancels all property animations on a node in a single call:
```lua
local node = gui.get_node("my_node")
-- animate to new position and scale
gui.animate(node, "position", vmath.vector3(100, 100, 0), go.EASING_LINEAR, 5)
gui.animate(node, "scale", vmath.vector3(0.5), go.EASING_LINEAR, 5)
...
-- cancel positioning and scaling at once
gui.cancel_animations(node)
```
 */
export function cancel_animations(node: node, property?: undefined | string | hash | any): void;
/**
 * Cancels any running flipbook animation on the specified node.
 * @param node node cancel flipbook animation for
 * @example ```lua
local node = gui.get_node("anim_node")
gui.cancel_flipbook(node)
```
 */
export function cancel_flipbook(node: node): void;
/**
 * Make a clone instance of a node. The cloned node will be identical to the
original node, except the id which is generated as the string "node" plus
a sequential unsigned integer value.
This function does not clone the supplied node's children nodes.
Use gui.clone_tree for that purpose.
 * @param node node to clone
 * @returns the cloned node
 */
export function clone(node: node): node;
/**
 * Make a clone instance of a node and all its children.
Use gui.clone to clone a node excluding its children.
 * @param node root node to clone
 * @returns a table mapping node ids to the corresponding cloned nodes
 */
export function clone_tree(node: node): unknown;
/**
 * Deletes the specified node. Any child nodes of the specified node will be
recursively deleted.
 * @param node node to delete
 * @example Delete a particular node and any child nodes it might have:
```lua
local node = gui.get_node("my_node")
gui.delete_node(node)
```
 */
export function delete_node(node: node): void;
/**
 * Delete a dynamically created texture.
 * @param texture texture id
 * @example ```lua
function init(self)
     -- Create a texture.
     if gui.new_texture("temp_tx", 10, 10, "rgb", string.rep('\0', 10 * 10 * 3)) then
         -- Do something with the texture.
         ...

         -- Delete the texture
         gui.delete_texture("temp_tx")
     end
end
```
 */
export function delete_texture(texture: string | hash): void;
/**
 * This is a callback-function, which is called by the engine when a gui component is finalized (destroyed). It can
be used to e.g. take some last action, report the finalization to other game object instances
or release user input focus (see `release_input_focus`). There is no use in starting any animations or similar
from this function since the gui component is about to be destroyed.
 * @param this script instance used for storing state
 * @example ```lua
function final(self)
    -- report finalization
    msg.post("my_friend_instance", "im_dead", {my_stats = self.some_value})
end
```
 */
export function final(this: any): void;
/**
 * Instead of using specific getters such as gui.get_position or gui.get_scale,
you can use gui.get instead and supply the property as a string or a hash.
While this function is similar to go.get, there are a few more restrictions
when operating in the gui namespace. Most notably, only these explicitly named properties are supported:

`"position"`
`"rotation"`
`"euler"`
`"scale"`
`"color"`
`"outline"`
`"shadow"`
`"size"`
`"fill_angle"` (pie)
`"inner_radius"` (pie)
`"leading"` (text)
`"tracking"` (text)
`"slice9"` (slice9)

The value returned will either be a vmath.vector4 or a single number, i.e getting the "position"
property will return a vec4 while getting the "position.x" property will return a single value.
You can also use this function to get material constants.
 * @param node node to get the property for
 * @param property the property to retrieve
 * @param options optional options table (only applicable for material constants)
- `index` integer index into array property (1 based)
 * @example Get properties on existing nodes:
```lua
local node = gui.get_node("my_box_node")
local node_position = gui.get(node, "position")
```
 */
export function get(node: node, property: string | hash | any, options?: any): unknown;
/**
 * Returns the adjust mode of a node.
The adjust mode defines how the node will adjust itself to screen
resolutions that differs from the one in the project settings.
 * @param node node from which to get the adjust mode (node)
 * @returns the current adjust mode
 */
export function get_adjust_mode(node: node): unknown;
/**
 * gets the node alpha
 * @param node node from which to get alpha
 * @returns alpha
 */
export function get_alpha(node: node): number;
/**
 * Returns the blend mode of a node.
Blend mode defines how the node will be blended with the background.
 * @param node node from which to get the blend mode
 * @returns blend mode
 */
export function get_blend_mode(node: node): unknown;
/**
 * If node is set as an inverted clipping node, it will clip anything inside as opposed to outside.
 * @param node node from which to get the clipping inverted state
 * @returns `true` or `false`
 */
export function get_clipping_inverted(node: node): boolean;
/**
 * Clipping mode defines how the node will clip it's children nodes
 * @param node node from which to get the clipping mode
 * @returns clipping mode

  `gui.CLIPPING_MODE_NONE`
  `gui.CLIPPING_MODE_STENCIL`

 */
export function get_clipping_mode(node: node): unknown;
/**
 * If node is set as visible clipping node, it will be shown as well as clipping. Otherwise, it will only clip but not show visually.
 * @param node node from which to get the clipping visibility state
 * @returns `true` or `false`
 */
export function get_clipping_visible(node: node): boolean;
/**
 * Returns the color of the supplied node. The components
of the returned vector4 contains the color channel values:



Component
Color value




x
Red value


y
Green value


z
Blue value


w
Alpha value



 * @param node node to get the color from
 * @returns node color
 */
export function get_color(node: node): vmath.vector4;
/**
 * Returns the rotation of the supplied node.
The rotation is expressed in degree Euler angles.
 * @param node node to get the rotation from
 * @returns node rotation
 */
export function get_euler(node: node): vmath.vector3;
/**
 * Returns the sector angle of a pie node.
 * @param node node from which to get the fill angle
 * @returns sector angle
 */
export function get_fill_angle(node: node): number;
/**
 * Get node flipbook animation.
 * @param node node to get flipbook animation from
 * @returns animation id
 */
export function get_flipbook(node: node): hash;
/**
 * This is only useful nodes with flipbook animations. Gets the normalized cursor of the flipbook animation on a node.
 * @param node node to get the cursor for (node)
 * @returns cursor value
 */
export function get_flipbook_cursor(node: node): number;
/**
 * This is only useful nodes with flipbook animations. Gets the playback rate of the flipbook animation on a node.
 * @param node node to set the cursor for
 * @returns playback rate
 */
export function get_flipbook_playback_rate(node: node): number;
/**
 * This is only useful for text nodes. The font must be mapped to the gui scene in the gui editor.
 * @param node node from which to get the font
 * @returns font id
 */
export function get_font(node: node): hash;
/**
 * This is only useful for text nodes. The font must be mapped to the gui scene in the gui editor.
 * @param font_name font of which to get the path hash
 * @returns path hash to resource
 * @example Get the text metrics for a text
```lua
function init(self)
  local node = gui.get_node("name")
  local font_name = gui.get_font(node)
  local font = gui.get_font_resource(font_name)
  local metrics = resource.get_text_metrics(font, "The quick brown fox\n jumps over the lazy dog")
end
```
 */
export function get_font_resource(font_name: hash | string): hash;
/**
 * Returns the scene height.
 * @returns scene height
 */
export function get_height(): number;
/**
 * Retrieves the id of the specified node.
 * @param node the node to retrieve the id from
 * @returns the id of the node
 * @example Gets the id of a node:
```lua
local node = gui.get_node("my_node")

local id = gui.get_id(node)
print(id) --> hash: [my_node]
```
 */
export function get_id(node: node): hash;
/**
 * Retrieve the index of the specified node among its siblings.
The index defines the order in which a node appear in a GUI scene.
Higher index means the node is drawn on top of lower indexed nodes.
 * @param node the node to retrieve the id from
 * @returns the index of the node
 * @example Compare the index order of two sibling nodes:
```lua
local node1 = gui.get_node("my_node_1")
local node2 = gui.get_node("my_node_2")

if gui.get_index(node1) < gui.get_index(node2) then
    -- node1 is drawn below node2
else
    -- node2 is drawn below node1
end
```
 */
export function get_index(node: node): number;
/**
 * gets the node inherit alpha state
 * @param node node from which to get the inherit alpha state
 * @returns `true` or `false`
 */
export function get_inherit_alpha(node: node): boolean;
/**
 * Returns the inner radius of a pie node.
The radius is defined along the x-axis.
 * @param node node from where to get the inner radius
 * @returns inner radius
 */
export function get_inner_radius(node: node): number;
/**
 * The layer must be mapped to the gui scene in the gui editor.
 * @param node node from which to get the layer
 * @returns layer id
 */
export function get_layer(node: node): hash;
/**
 * gets the scene current layout
 * @returns layout id
 */
export function get_layout(): hash;
/**
 * Returns the sprites and links found in the text node's current layout.
Each object's `x` and `y` identify its lower-left corner relative to the
text node's pivot, before applying the node's scale and rotation.
 * @param node text node to inspect
 * @returns layout objects in source order
 */
export function get_layout_objects(node: node): unknown;
/**
 * Returns a table mapping each layout id hash to a vector3(width, height, 0). For the default layout,
the current scene resolution is returned. If a layout name is not present in the Display Profiles (or when
no display profiles are assigned), the width/height pair is 0.
 */
export function get_layouts(): LuaMap<hash, vmath.vector3>;
/**
 * Returns the leading value for a text node.
 * @param node node from where to get the leading
 * @returns leading scaling value (default=1)
 */
export function get_leading(node: node): number;
/**
 * Returns whether a text node is in line-break mode or not.
This is only useful for text nodes.
 * @param node node from which to get the line-break for
 * @returns `true` or `false`
 */
export function get_line_break(node: node): boolean;
/**
 * Returns the material of a node.
The material must be mapped to the gui scene in the gui editor.
 * @param node node to get the material for
 * @returns material id
 * @example Getting the material for a node, and assign it to another node:
```lua
local node1 = gui.get_node("my_node")
local node2 = gui.get_node("other_node")
local node1_material = gui.get_material(node1)
gui.set_material(node2, node1_material)
```
 */
export function get_material(node: node): hash;
/**
 * Retrieves the node with the specified id.
 * @param id id of the node to retrieve
 * @returns a new node instance
 * @example Gets a node by id and change its color:
```lua
local node = gui.get_node("my_node")
local red = vmath.vector4(1.0, 0.0, 0.0, 1.0)
gui.set_color(node, red)
```
 */
export function get_node(id: string | hash): node;
/**
 * Returns the outer bounds mode for a pie node.
 * @param node node from where to get the outer bounds mode
 * @returns the outer bounds mode of the pie node
 */
export function get_outer_bounds(node: node): unknown;
/**
 * Returns the outline color of the supplied node.
See gui.get_color for info how vectors encode color values.
 * @param node node to get the outline color from
 * @returns outline color
 */
export function get_outline(node: node): vmath.vector4;
/**
 * Returns the parent node of the specified node.
If the supplied node does not have a parent, `nil` is returned.
 * @param node the node from which to retrieve its parent
 * @returns parent instance or `nil`
 */
export function get_parent(node: node): node | undefined;
/**
 * Get the paricle fx for a gui node
 * @param node node to get particle fx for
 * @returns particle fx id
 */
export function get_particlefx(node: node): hash;
/**
 * Returns the number of generated vertices around the perimeter
of a pie node.
 * @param node pie node
 * @returns vertex count
 */
export function get_perimeter_vertices(node: node): number;
/**
 * The pivot specifies how the node is drawn and rotated from its position.
 * @param node node to get pivot from
 * @returns pivot constant

  `gui.PIVOT_CENTER`
  `gui.PIVOT_N`
  `gui.PIVOT_NE`
  `gui.PIVOT_E`
  `gui.PIVOT_SE`
  `gui.PIVOT_S`
  `gui.PIVOT_SW`
  `gui.PIVOT_W`
  `gui.PIVOT_NW`

 */
export function get_pivot(node: node): unknown;
/**
 * Returns the position of the supplied node.
 * @param node node to get the position from
 * @returns node position
 */
export function get_position(node: node): vmath.vector3;
/**
 * Returns the rotation of the supplied node.
The rotation is expressed as a quaternion
 * @param node node to get the rotation from
 * @returns node rotation
 */
export function get_rotation(node: node): vmath.quaternion;
/**
 * Returns the scale of the supplied node.
 * @param node node to get the scale from
 * @returns node scale
 */
export function get_scale(node: node): vmath.vector3;
/**
 * Returns the screen position of the supplied node. This function returns the
calculated transformed position of the node, taking into account any parent node
transforms.
 * @param node node to get the screen position from
 * @returns node screen position
 */
export function get_screen_position(node: node): vmath.vector3;
/**
 * Returns the shadow color of the supplied node.
See gui.get_color for info how vectors encode color values.
 * @param node node to get the shadow color from
 * @returns node shadow color
 */
export function get_shadow(node: node): vmath.vector4;
/**
 * Returns the size of the supplied node.
 * @param node node to get the size from
 * @returns node size
 */
export function get_size(node: node): vmath.vector3;
/**
 * Returns the size of a node.
The size mode defines how the node will adjust itself in size. Automatic
size mode alters the node size based on the node's content. Automatic size
mode works for Box nodes and Pie nodes which will both adjust their size
to match the assigned image. Particle fx and Text nodes will ignore
any size mode setting.
 * @param node node from which to get the size mode (node)
 * @returns the current size mode
 */
export function get_size_mode(node: node): unknown;
/**
 * Returns the slice9 configuration values for the node.
 * @param node node to manipulate
 * @returns configuration values
 */
export function get_slice9(node: node): vmath.vector4;
/**
 * Returns the text value of a text node. This is only useful for text nodes.
 * @param node node from which to get the text
 * @returns text value
 */
export function get_text(node: node): string;
/**
 * Returns the texture of a node.
This is currently only useful for box or pie nodes.
The texture must be mapped to the gui scene in the gui editor.
 * @param node node to get texture from
 * @returns texture id
 */
export function get_texture(node: node): hash;
/**
 * Returns the tracking value of a text node.
 * @param node node from where to get the tracking
 * @returns tracking scaling number (default=0)
 */
export function get_tracking(node: node): number;
/**
 * Get a node and all its children as a Lua table.
 * @param node root node to get node tree from
 * @returns a table mapping node ids to the corresponding nodes
 */
export function get_tree(node: node): unknown;
/**
 * gets the node type
 * @param node node from which to get the type
 * @returns type & id of the custom type
 */
export function get_type(node: node): LuaMultiReturn<[unknown, number | undefined]>;
/**
 * Returns `true` if a node is visible and `false` if it's not.
Invisible nodes are not rendered.
 * @param node node to query
 * @returns whether the node is visible or not
 */
export function get_visible(node: node): boolean;
/**
 * Returns the scene width.
 * @returns scene width
 */
export function get_width(): number;
/**
 * The x-anchor specifies how the node is moved when the game is run in a different resolution.
 * @param node node to get x-anchor from
 * @returns anchor constant

`gui.ANCHOR_NONE`
`gui.ANCHOR_LEFT`
`gui.ANCHOR_RIGHT`

 */
export function get_xanchor(node: node): unknown;
/**
 * The y-anchor specifies how the node is moved when the game is run in a different resolution.
 * @param node node to get y-anchor from
 * @returns anchor constant

`gui.ANCHOR_NONE`
`gui.ANCHOR_TOP`
`gui.ANCHOR_BOTTOM`

 */
export function get_yanchor(node: node): unknown;
/**
 * Hides the on-display touch keyboard on the device.
 */
export function hide_keyboard(): void;
/**
 * This is a callback-function, which is called by the engine when a gui component is initialized. It can be used
to set the initial state of the script and gui scene.
 * @param this script instance used for storing state
 * @example ```lua
function init(self)
    -- set up useful data
    self.my_value = 1
end
```
 */
export function init(this: any): void;
/**
 * Returns `true` if a node is enabled and `false` if it's not.
Disabled nodes are not rendered and animations acting on them are not evaluated.
 * @param node node to query
 * @param recursive check hierarchy recursively
 * @returns whether the node is enabled or not
 */
export function is_enabled(node: node, recursive?: boolean): boolean;
export namespace layout_object {
/**
 * markup attributes keyed by name
 */
export let attributes: unknown;
/**
 * resolved object height
 */
export let height: number;
/**
 * the object's `id` attribute, or its generated layout object id
 */
export let id: hash;
/**
 * visible UTF-32 text length covered by the object
 */
export let text_length: number;
/**
 * zero-based UTF-32 offset in the visible text
 */
export let text_offset: number;
/**
 * object type, currently `link` or `sprite`
 */
export let type: string;
/**
 * resolved object width
 */
export let width: number;
/**
 * unscaled lower-left x-coordinate relative to the text node's pivot
 */
export let x: number;
/**
 * unscaled lower-left y-coordinate relative to the text node's pivot
 */
export let y: number;
}/**
 * Alters the ordering of the two supplied nodes by moving the first node
above the second.
If the second argument is `nil` the first node is moved to the top.
 * @param node to move
 * @param reference reference node above which the first node should be moved
 */
export function move_above(node: node, reference: node | undefined): void;
/**
 * Alters the ordering of the two supplied nodes by moving the first node
below the second.
If the second argument is `nil` the first node is moved to the bottom.
 * @param node to move
 * @param reference reference node below which the first node should be moved
 */
export function move_below(node: node, reference: node | undefined): void;
/**
 * Dynamically create a new box node.
 * @param pos node position
 * @param size node size
 * @returns new box node
 */
export function new_box_node(pos: vmath.vector3 | vmath.vector4, size: vmath.vector3): node;
/**
 * Dynamically create a particle fx node.
 * @param pos node position
 * @param particlefx particle fx resource name
 * @returns new particle fx node
 */
export function new_particlefx_node(pos: vmath.vector3 | vmath.vector4, particlefx: hash | string): node;
/**
 * Dynamically create a new pie node.
 * @param pos node position
 * @param size node size
 * @returns new pie node
 */
export function new_pie_node(pos: vmath.vector3 | vmath.vector4, size: vmath.vector3): node;
/**
 * Dynamically create a new text node.
 * @param pos node position
 * @param text node text
 * @returns new text node
 */
export function new_text_node(pos: vmath.vector3 | vmath.vector4, text: string): node;
/**
 * Dynamically create a new texture.
 * @param texture_id texture id
 * @param width texture width
 * @param height texture height
 * @param type texture type

`"rgb"` or `image.TYPE_RGB` - RGB
`"rgba"` or `image.TYPE_RGBA` - RGBA
`"l"` or `image.TYPE_LUMINANCE` - LUMINANCE
`"astc"` - ASTC compressed format

 * @param buffer texture data
 * @param flip flip texture vertically
 * @returns texture creation was successful & one of the gui.RESULT_* codes if unsuccessful
 * @example How to create a texture and apply it to a new box node:
```lua
function init(self)
     local w = 200
     local h = 300

     -- A nice orange. String with the RGB values.
     local orange = string.char(0xff) .. string.char(0x80) .. string.char(0x10)

     -- Create the texture. Repeat the color string for each pixel.
     local ok, reason = gui.new_texture("orange_tx", w, h, "rgb", string.rep(orange, w * h))
     if ok then
         -- Create a box node and apply the texture to it.
         local n = gui.new_box_node(vmath.vector3(200, 200, 0), vmath.vector3(w, h, 0))
         gui.set_texture(n, "orange_tx")
     else
         -- Could not create texture for some reason...
         if reason == gui.RESULT_TEXTURE_ALREADY_EXISTS then
             ...
         else
             ...
         end
     end
end
```

How to create a texture using .astc format
```lua
local path = "/assets/images/logo_4x4.astc"
local buffer = sys.load_resource(path)
local n = gui.new_box_node(pos, vmath.vector3(size, size, 0))
-- size is read from the .astc buffer
-- flip is not supported
gui.new_texture(path, 0, 0, "astc", buffer, false)
gui.set_texture(n, path)
```
 */
export function new_texture(texture_id: string | hash, width: number, height: number, type: string | any, buffer: string, flip: boolean): LuaMultiReturn<[boolean, unknown | undefined]>;
/**
 * This is a callback-function, which is called by the engine when user input is sent to the instance of the gui component.
It can be used to take action on the input, e.g. modify the gui according to the input.
For an instance to obtain user input, it must first acquire input
focus through the message `acquire_input_focus`.
Any instance that has obtained input will be put on top of an
input stack. Input is sent to all listeners on the stack until the
end of stack is reached, or a listener returns `true`
to signal that it wants input to be consumed.
See the documentation of acquire_input_focus for more
information.
 * @param this script instance used for storing state
 * @param action_id id of the received input action, as mapped in the input_binding-file, or `nil` for pointer movement and accelerometer samples; check `action.source` to distinguish them
 * @param action input data for the action
 * @returns optional boolean to signal if the input should be consumed (not passed on to others) or not, default is false
 * @example ```lua
function on_input(self, action_id, action)
    -- check for input
    if action_id == hash("my_action") then
        -- take appropritate action
        self.my_value = action.value
    end
    -- consume input
    return true
end
```
 */
export function on_input(this: any, action_id: hash | undefined, action: any): boolean | undefined;
/**
 * This is a callback-function, which is called by the engine whenever a message has been sent to the gui component.
It can be used to take action on the message, e.g. update the gui or send a response back to the sender of the message.
The `message` parameter is a table containing the message data. If the message is sent from the engine, the
documentation of the message specifies which data is supplied.
See the update function for examples on how to use this callback-function.
 * @param this script instance used for storing state
 * @param message_id id of the received message
 * @param message a table containing the message data
 * @param sender address of the sender
 */
export function on_message(this: any, message_id: hash, message: any, sender: url): void;
/**
 * 
This is a callback-function, which is called by the engine when the gui script is reloaded, e.g. from the editor.
It can be used for live development, e.g. to tweak constants or set up the state properly for the script.

 * @param this script instance used for storing state
 * @example ```lua
function on_reload(self)
    -- restore some color (or similar)
    gui.set_color(gui.get_node("my_node"), self.my_original_color)
end
```
 */
export function on_reload(this: any): void;
/**
 * Tests whether a coordinate is within the bounding box of a
node.
 * @param node node to be tested for picking
 * @param x x-coordinate (see on_input )
 * @param y y-coordinate (see on_input )
 * @returns pick result
 */
export function pick_node(node: node, x: number, y: number): boolean;
/**
 * Play flipbook animation on a box or pie node.
The current node texture must contain the animation.
Use this function to set one-frame still images on the node.
 * @param node node to set animation for
 * @param animation animation id
 * @param complete_function optional function to call when the animation has completed

`self`

script_instance The current script instance.

`node`

node The node that is animated.


 * @param play_properties optional playback properties
 * @example Set the texture of a node to a flipbook animation from an atlas:
```lua
local function anim_callback(self, node)
    -- Take action after animation has played.
end

function init(self)
    -- Create a new node and set the texture to a flipbook animation
    local node = gui.get_node("button_node")
    gui.set_texture(node, "gui_sprites")
    gui.play_flipbook(node, "animated_button")
end
```

Set the texture of a node to an image from an atlas:
```lua
-- Create a new node and set the texture to a "button.png" from atlas
local node = gui.get_node("button_node")
gui.set_texture(node, "gui_sprites")
gui.play_flipbook(node, "button")
```
 */
export function play_flipbook(node: node, animation: string | hash, complete_function?: (this: any, node: node,) => void, play_properties?: { offset?: number; playback_rate?: number }): void;
/**
 * Plays the paricle fx for a gui node
 * @param node node to play particle fx for
 * @param emitter_state_function optional callback function that will be called when an emitter attached to this particlefx changes state.
 * @example How to play a particle fx when a gui node is created.
The callback receives the gui node, the hash of the id
of the emitter, and the new state of the emitter as particlefx.EMITTER_STATE_.
```lua
local function emitter_state_change(self, node, emitter, state)
  if emitter == hash("exhaust") and state == particlefx.EMITTER_STATE_POSTSPAWN then
    -- exhaust is done spawning particles...
  end
end

function init(self)
    gui.play_particlefx(gui.get_node("particlefx"), emitter_state_change)
end
```
 */
export function play_particlefx(node: node, emitter_state_function?: any | any): void;
export namespace play_properties {
/**
 * Normalized initial animation cursor.
 */
export let offset_: number;
/**
 * Positive animation playback rate.
 */
export let playback_rate_: number;
}/**
 * Resets the input context of keyboard. This will clear marked text.
 */
export function reset_keyboard(): void;
/**
 * Resets the node material to the material assigned in the gui scene.
 * @param node node to reset the material for
 * @example Resetting the material for a node:
```lua
local node = gui.get_node("my_node")
gui.reset_material(node)
```
 */
export function reset_material(node: node): void;
/**
 * Resets all nodes in the current GUI scene to their initial state.
The reset only applies to static node loaded from the scene.
Nodes that are created dynamically from script are not affected.
 */
export function reset_nodes(): void;
/**
 * Converts a screen-space position to the local position value for the supplied node.
The conversion takes the parent transform, anchors, adjust mode, and adjust reference into account.
 * @param node node whose local position space should be used
 * @param screen_position screen-space position
 * @returns local position value for the node
 * @example Animate a node to the pressed pointer position:
```lua
function init(self)
    msg.post(".", "acquire_input_focus")
    self.marker = gui.get_node("marker")
end

function on_input(self, action_id, action)
    if action_id == hash("touch") and action.pressed then
        local screen_position = vmath.vector3(action.screen_x, action.screen_y, 0)
        local target_position = gui.screen_to_local(self.marker, screen_position)
        gui.animate(self.marker, gui.PROP_POSITION, target_position, gui.EASING_OUTQUAD, 0.2)
        return true
    end
end
```
 */
export function screen_to_local(node: node, screen_position: vmath.vector3): vmath.vector3;
/**
 * Instead of using specific setteres such as gui.set_position or gui.set_scale,
you can use gui.set instead and supply the property as a string or a hash.
While this function is similar to go.get and go.set, there are a few more restrictions
when operating in the gui namespace. Most notably, only these named properties identifiers are supported:

`"position"`
`"rotation"`
`"euler"`
`"scale"`
`"color"`
`"outline"`
`"shadow"`
`"size"`
`"fill_angle"` (pie)
`"inner_radius"` (pie)
`"leading"` (text)
`"tracking"` (text)
`"slice9"` (slice9)

The value to set must either be a vmath.vector4, vmath.vector3, vmath.quat or a single number and depends on the property name you want to set.
I.e when setting the "position" property, you need to use a vmath.vector4 and when setting a single component of the property,
such as "position.x", you need to use a single value.
Note: When setting the rotation using the "rotation" property, you need to pass in a vmath.quat. This behaviour is different than from the gui.set_rotation function,
the intention is to move new functionality closer to go namespace so that migrating between gui and go is easier. To set the rotation using degrees instead,
use the "euler" property instead. The rotation and euler properties are linked, changing one of them will change the backing data of the other.
Similar to go.set, you can also use gui.set for setting material constant values on a node. E.g if a material has specified a constant called `tint` in
the .material file, you can use gui.set to set the value of that constant by calling `gui.set(node, "tint", vmath.vec4(1,0,0,1))`, or `gui.set(node, "matrix", vmath.matrix4())`
if the constant is a matrix. Arrays are also supported by gui.set - to set an array constant, you need to pass in an options table with the 'index' key set.
If the material has a constant array called 'tint_array' specified in the material, you can use `gui.set(node, "tint_array", vmath.vec4(1,0,0,1), { index = 4})` to set the fourth array element to a different value.
 * @param node node to set the property for, or msg.url() to the gui itself
 * @param property the property to set
 * @param value the property to set. `nil` is only supported for removing runtime texture mappings with `gui.set(msg.url(), "textures", nil, {key = ...})`.
 * @param options optional material-constant options
 * @example Updates the position property on an existing node:
```lua
local node = gui.get_node("my_box_node")
local node_position = gui.get(node, "position")
gui.set(node, "position.x", node_position.x + 128)
```

Updates the rotation property on an existing node:
```lua
local node = gui.get_node("my_box_node")
gui.set(node, "rotation", vmath.quat_rotation_z(math.rad(45)))
-- this is equivalent to:
gui.set(node, "euler.z", 45)
-- or using the entire vector:
gui.set(node, "euler", vmath.vector3(0,0,45))
-- or using the set_rotation
gui.set_rotation(node, vmath.vector3(0,0,45))
```

Sets various material constants for a node:
```lua
local node = gui.get_node("my_box_node")
gui.set(node, "tint", vmath.vector4(1,0,0,1))
-- matrix4 is also supported
gui.set(node, "light_matrix", vmath.matrix4())
-- update a constant in an array at position 4. the array is specified in the shader as:
-- uniform vec4 tint_array[4]; // lua is 1 based, shader is 0 based
gui.set(node, "tint_array", vmath.vector4(1,0,0,1), { index = 4 })
-- update a matrix constant in an array at position 4. the array is specified in the shader as:
-- uniform mat4 light_matrix_array[4];
gui.set(node, "light_matrix_array", vmath.matrix4(), { index = 4 })
-- update a sub-element in a constant
gui.set(node, "tint.x", 1)
-- update a sub-element in an array constant at position 4
gui.set(node, "tint_array.x", 1, {index = 4})
```

Set a named property
```lua
function on_message(self, message_id, message, sender)
   if message_id == hash("set_font") then
       gui.set(msg.url(), "fonts", message.font, {key = "my_font_name"})
       gui.set_font(gui.get_node("text"), "my_font_name")
   elseif message_id == hash("set_texture") then
       gui.set(msg.url(), "textures", message.texture, {key = "my_texture"})
       gui.set_texture(gui.get_node("box"), "my_texture")
       gui.play_flipbook(gui.get_node("box"), "logo_256")
   end
end
```

Remove a named runtime texture resource mapping:
```lua
local atlas_id = resource.create_atlas("/runtime.texturesetc", atlas_params)
gui.set(msg.url(), "textures", atlas_id, {key = "runtime_texture"})
gui.set_texture(gui.get_node("box"), "runtime_texture")

-- Later, remove the GUI mapping before releasing the atlas resource.
gui.set(msg.url(), "textures", nil, {key = "runtime_texture"})
resource.release(atlas_id)
```
 */
export function set(node: node | url, property: string | hash | any, value: number | vmath.vector4 | vmath.vector3 | vmath.quaternion | undefined, options?: any): void;
/**
 * Sets the adjust mode on a node.
The adjust mode defines how the node will adjust itself to screen
resolutions that differs from the one in the project settings.
 * @param node node to set adjust mode for
 * @param adjust_mode adjust mode to set
 */
export function set_adjust_mode(node: node, adjust_mode: any): void;
/**
 * sets the node alpha
 * @param node node for which to set alpha
 * @param alpha 0..1 alpha color
 */
export function set_alpha(node: node, alpha: number): void;
/**
 * Set the blend mode of a node.
Blend mode defines how the node will be blended with the background.
 * @param node node to set blend mode for
 * @param blend_mode blend mode to set
 */
export function set_blend_mode(node: node, blend_mode: any): void;
/**
 * If node is set as an inverted clipping node, it will clip anything inside as opposed to outside.
 * @param node node to set clipping inverted state for
 * @param inverted `true` or `false`
 */
export function set_clipping_inverted(node: node, inverted: boolean): void;
/**
 * Clipping mode defines how the node will clip it's children nodes
 * @param node node to set clipping mode for
 * @param clipping_mode clipping mode to set

  `gui.CLIPPING_MODE_NONE`
  `gui.CLIPPING_MODE_STENCIL`

 */
export function set_clipping_mode(node: node, clipping_mode: any): void;
/**
 * If node is set as an visible clipping node, it will be shown as well as clipping. Otherwise, it will only clip but not show visually.
 * @param node node to set clipping visibility for
 * @param visible `true` or `false`
 */
export function set_clipping_visible(node: node, visible: boolean): void;
/**
 * Sets the color of the supplied node. The components
of the supplied vector3 or vector4 should contain the color channel values
in the range 0 to 1:



Component
Color value




x
Red value


y
Green value


z
Blue value


w vector4
Alpha value



 * @param node node to set the color for
 * @param color new color
 */
export function set_color(node: node, color: vmath.vector3 | vmath.vector4): void;
/**
 * Sets a node to the disabled or enabled state.
Disabled nodes are not rendered and animations acting on them are not evaluated.
 * @param node node to be enabled/disabled
 * @param enabled whether the node should be enabled or not
 */
export function set_enabled(node: node, enabled: boolean): void;
/**
 * Sets the rotation of the supplied node.
The rotation is expressed in degree Euler angles.
 * @param node node to set the rotation for
 * @param rotation new rotation
 */
export function set_euler(node: node, rotation: vmath.vector3 | vmath.vector4): void;
/**
 * Set the sector angle of a pie node.
 * @param node node to set the fill angle for
 * @param angle sector angle
 */
export function set_fill_angle(node: node, angle: number): void;
/**
 * This is only useful nodes with flipbook animations. The cursor is normalized.
 * @param node node to set the cursor for
 * @param cursor cursor value
 */
export function set_flipbook_cursor(node: node, cursor: number): void;
/**
 * This is only useful nodes with flipbook animations. Sets the playback rate of the flipbook animation on a node. Must be positive.
 * @param node node to set the cursor for
 * @param playback_rate playback rate
 */
export function set_flipbook_playback_rate(node: node, playback_rate: number): void;
/**
 * This is only useful for text nodes.
The font must be mapped to the gui scene in the gui editor.
 * @param node node for which to set the font
 * @param font font id
 */
export function set_font(node: node, font: string | hash): void;
/**
 * Set the id of the specicied node to a new value.
Nodes created with the gui.new_*_node() functions get
an empty id. This function allows you to give dynamically
created nodes an id.
⚠ No checking is done on the uniqueness of supplied ids.
It is up to you to make sure you use unique ids.
 * @param node node to set the id for
 * @param id id to set
 * @example Create a new node and set its id:
```lua
local pos = vmath.vector3(100, 100, 0)
local size = vmath.vector3(100, 100, 0)
local node = gui.new_box_node(pos, size)
gui.set_id(node, "my_new_node")
```
 */
export function set_id(node: node, id: string | hash): void;
/**
 * sets the node inherit alpha state
 * @param node node from which to set the inherit alpha state
 * @param inherit_alpha `true` or `false`
 */
export function set_inherit_alpha(node: node, inherit_alpha: boolean): void;
/**
 * Sets the inner radius of a pie node.
The radius is defined along the x-axis.
 * @param node node to set the inner radius for
 * @param radius inner radius
 */
export function set_inner_radius(node: node, radius: number): void;
/**
 * The layer must be mapped to the gui scene in the gui editor.
 * @param node node for which to set the layer
 * @param layer layer id
 */
export function set_layer(node: node, layer: string | hash): void;
/**
 * Applies a named layout on the GUI scene. This re-applies per-layout node descriptors
and, if a matching Display Profile exists, updates the scene resolution. Emits
the "layout_changed" message to the scene script when the layout actually changes.
 * @param layout the layout id to apply
 * @returns true if the layout exists in the scene and was applied, false otherwise
 */
export function set_layout(layout: string | hash): boolean;
/**
 * Sets the leading value for a text node. This value is used to
scale the line spacing of text.
 * @param node node for which to set the leading
 * @param leading a scaling value for the line spacing (default=1)
 */
export function set_leading(node: node, leading: number): void;
/**
 * Sets the line-break mode on a text node.
This is only useful for text nodes.
 * @param node node to set line-break for
 * @param line_break `true` or `false`
 */
export function set_line_break(node: node, line_break: boolean): void;
/**
 * Set the material on a node. The material must be mapped to the gui scene in the gui editor,
and assigning a material is supported for all node types. To set the default material that
is assigned to the gui scene node, use `gui.reset_material(node_id)` instead.
 * @param node node to set material for
 * @param material material id
 * @example Assign an existing material to a node:
```lua
local node = gui.get_node("my_node")
gui.set_material(node, "my_material")
```
 */
export function set_material(node: node, material: string | hash): void;
export namespace set_options {
/**
 * One-based material-constant array index.
 */
export let index_: number;
/**
 * Internal property name.
 */
export let key_: hash;
}/**
 * Sets the outer bounds mode for a pie node.
 * @param node node for which to set the outer bounds mode
 * @param bounds_mode the outer bounds mode of the pie node
 */
export function set_outer_bounds(node: node, bounds_mode: any): void;
/**
 * Sets the outline color of the supplied node.
See gui.set_color for info how vectors encode color values.
 * @param node node to set the outline color for
 * @param color new outline color
 */
export function set_outline(node: node, color: vmath.vector3 | vmath.vector4): void;
/**
 * Sets the parent node of the specified node.
 * @param node node for which to set its parent
 * @param parent parent node to set, pass `nil` to remove parent
 * @param keep_scene_transform optional flag to make the scene position being perserved
 */
export function set_parent(node: node, parent?: node, keep_scene_transform?: boolean): void;
/**
 * Set the paricle fx for a gui node
 * @param node node to set particle fx for
 * @param particlefx particle fx id
 */
export function set_particlefx(node: node, particlefx: hash | string): void;
/**
 * Sets the number of generated vertices around the perimeter of a pie node.
 * @param node pie node
 * @param vertices vertex count
 */
export function set_perimeter_vertices(node: node, vertices: number): void;
/**
 * The pivot specifies how the node is drawn and rotated from its position.
 * @param node node to set pivot for
 * @param pivot pivot constant

  `gui.PIVOT_CENTER`
  `gui.PIVOT_N`
  `gui.PIVOT_NE`
  `gui.PIVOT_E`
  `gui.PIVOT_SE`
  `gui.PIVOT_S`
  `gui.PIVOT_SW`
  `gui.PIVOT_W`
  `gui.PIVOT_NW`

 */
export function set_pivot(node: node, pivot: any): void;
/**
 * Sets the position of the supplied node.
 * @param node node to set the position for
 * @param position new position
 */
export function set_position(node: node, position: vmath.vector3 | vmath.vector4): void;
/**
 * Set the order number for the current GUI scene.
The number dictates the sorting of the "gui" render predicate,
in other words in which order the scene will be rendered in relation
to other currently rendered GUI scenes.
The number must be in the range 0 to 15.
 * @param order rendering order (0-15)
 */
export function set_render_order(order: number): void;
/**
 * Sets the rotation of the supplied node.
The rotation is expressed as a quaternion
 * @param node node to set the rotation for
 * @param rotation new rotation
 */
export function set_rotation(node: node, rotation: vmath.quaternion | vmath.vector4): void;
/**
 * Sets how the safe area is applied to this gui scene.
 * @param mode safe area mode
 */
export function set_safe_area_mode(mode: any): void;
/**
 * Sets the scaling of the supplied node.
 * @param node node to set the scale for
 * @param scale new scale
 */
export function set_scale(node: node, scale: vmath.vector3 | vmath.vector4): void;
/**
 * Set the screen position to the supplied node
 * @param node node to set the screen position to
 * @param screen_position screen position
 */
export function set_screen_position(node: node, screen_position: vmath.vector3): void;
/**
 * Sets the shadow color of the supplied node.
See gui.set_color for info how vectors encode color values.
 * @param node node to set the shadow color for
 * @param color new shadow color
 */
export function set_shadow(node: node, color: vmath.vector3 | vmath.vector4): void;
/**
 * Sets the size of the supplied node.
⚠ You can only set size on nodes with size mode set to SIZE_MODE_MANUAL
 * @param node node to set the size for
 * @param size new size
 */
export function set_size(node: node, size: vmath.vector3 | vmath.vector4): void;
/**
 * Sets the size mode of a node.
The size mode defines how the node will adjust itself in size. Automatic
size mode alters the node size based on the node's content. Automatic size
mode works for Box nodes and Pie nodes which will both adjust their size
to match the assigned image. Particle fx and Text nodes will ignore
any size mode setting.
 * @param node node to set size mode for
 * @param size_mode size mode to set
 */
export function set_size_mode(node: node, size_mode: any): void;
/**
 * Set the slice9 configuration values for the node.
 * @param node node to manipulate
 * @param values new values
 */
export function set_slice9(node: node, values: vmath.vector4): void;
/**
 * Set the text value of a text node. This is only useful for text nodes.
 * @param node node to set text for
 * @param text text to set
 */
export function set_text(node: node, text: string | number): void;
/**
 * Set the texture on a box or pie node. The texture must be mapped to
the gui scene in the gui editor. The function points out which texture
the node should render from. If the texture is an atlas, further
information is needed to select which image/animation in the atlas
to render. In such cases, use `gui.play_flipbook()` in
addition to this function.
 * @param node node to set texture for
 * @param texture texture id
 * @example To set a texture (or animation) from an atlas:
```lua
local node = gui.get_node("box_node")
gui.set_texture(node, "my_atlas")
gui.play_flipbook(node, "image")
```

Set a dynamically created texture to a node. Note that there is only
one texture image in this case so ```lua
gui.set_texture()``` is
sufficient.
```lua
local w = 200
local h = 300
-- A nice orange. String with the RGB values.
local orange = string.char(0xff) .. string.char(0x80) .. string.char(0x10)
-- Create the texture. Repeat the color string for each pixel.
if gui.new_texture("orange_tx", w, h, "rgb", string.rep(orange, w * h)) then
    local node = gui.get_node("box_node")
    gui.set_texture(node, "orange_tx")
end
```
 */
export function set_texture(node: node, texture: string | hash): void;
/**
 * Set the texture buffer data for a dynamically created texture.
 * @param texture texture id
 * @param width texture width
 * @param height texture height
 * @param type texture type

  `"rgb"` or `image.TYPE_RGB` - RGB
  `"rgba"` or `image.TYPE_RGBA` - RGBA
  `"l"` or `image.TYPE_LUMINANCE` - LUMINANCE
  `"astc"` - ASTC compressed format

 * @param buffer texture data
 * @param flip flip texture vertically
 * @returns setting the data was successful
 * @example ```lua
function init(self)
     local w = 200
     local h = 300

     -- Create a dynamic texture, all white.
     if gui.new_texture("dynamic_tx", w, h, "rgb", string.rep(string.char(0xff), w * h * 3)) then
         -- Create a box node and apply the texture to it.
         local n = gui.new_box_node(vmath.vector3(200, 200, 0), vmath.vector3(w, h, 0))
         gui.set_texture(n, "dynamic_tx")

         ...

         -- Change the data in the texture to a nice orange.
         local orange = string.char(0xff) .. string.char(0x80) .. string.char(0x10)
         if gui.set_texture_data("dynamic_tx", w, h, "rgb", string.rep(orange, w * h)) then
             -- Go on and to more stuff
             ...
         end
     else
         -- Something went wrong
         ...
     end
end
```
 */
export function set_texture_data(texture: string | hash, width: number, height: number, type: string | any, buffer: string, flip: boolean): boolean;
/**
 * Sets the tracking value of a text node. This value is used to
adjust the vertical spacing of characters in the text.
 * @param node node for which to set the tracking
 * @param tracking a scaling number for the letter spacing (default=0)
 */
export function set_tracking(node: node, tracking: number): void;
/**
 * Set if a node should be visible or not. Only visible nodes are rendered.
 * @param node node to be visible or not
 * @param visible whether the node should be visible or not
 */
export function set_visible(node: node, visible: boolean): void;
/**
 * The x-anchor specifies how the node is moved when the game is run in a different resolution.
 * @param node node to set x-anchor for
 * @param anchor anchor constant

`gui.ANCHOR_NONE`
`gui.ANCHOR_LEFT`
`gui.ANCHOR_RIGHT`

 */
export function set_xanchor(node: node, anchor: any): void;
/**
 * The y-anchor specifies how the node is moved when the game is run in a different resolution.
 * @param node node to set y-anchor for
 * @param anchor anchor constant

`gui.ANCHOR_NONE`
`gui.ANCHOR_TOP`
`gui.ANCHOR_BOTTOM`

 */
export function set_yanchor(node: node, anchor: any): void;
/**
 * Shows the on-display touch keyboard.
The specified type of keyboard is displayed if it is available on
the device.
This function is only available on iOS and Android.  🤖.
 * @param type keyboard type
 * @param autoclose if the keyboard should automatically close when clicking outside
 */
export function show_keyboard(type: any, autoclose: boolean): void;
/**
 * Stops the particle fx for a gui node
 * @param node node to stop particle fx for
 * @param options options used when stopping the particle fx
 */
export function stop_particlefx(node: node, options?: { clear: boolean }): void;
/**
 * This is a callback-function, which is called by the engine every frame to update the state of a gui component.
It can be used to perform any kind of gui related tasks, e.g. animating nodes.
 * @param this script instance used for storing state
 * @param dt the time-step of the frame update
 * @example This example demonstrates how to update a text node that displays game score in a counting fashion.
It is assumed that the gui component receives messages from the game when a new score is to be shown.
```lua
function init(self)
    -- fetch the score text node for later use (assumes it is called "score")
    self.score_node = gui.get_node("score")
    -- keep track of the current score counted up so far
    self.current_score = 0
    -- keep track of the target score we should count up to
    self.target_score = 0
    -- how fast we will update the score, in score/second
    self.score_update_speed = 1
end

function update(self, dt)
    -- check if target score is more than current score
    if self.current_score < self.target_score
        -- increment current score according to the speed
        self.current_score = self.current_score + dt * self.score_update_speed
        -- check if we went past the target score, clamp current score in that case
        if self.current_score > self.target_score then
            self.current_score = self.target_score
        end
        -- update the score text node
        gui.set_text(self.score_node, "" .. math.floor(self.current_score))
    end
end

function on_message(self, message_id, message, sender)
    -- check the message
    if message_id == hash("set_score") then
        self.target_score = message.score
    end
end
```
 */
export function update(this: any, dt: number): void;
}declare namespace gui {
export type final = (this: any) => void;
export type init = (this: any) => void;
export type on_input = (this: any, action_id: hash, action: go.input_message) => void;
export type on_message = (this: any, message_id: hash, message: object, sender: url) => void;
export type on_reload = (this: any) => void;
export type update = (this: any, dt: number) => void;
}

declare namespace html5 {
/**
 * Executes the supplied string as JavaScript inside the browser.
A call to this function is blocking, the result is returned as-is, as a string.
(Internally this will execute the string using the `eval()` JavaScript function.)
 * @param code Javascript code to run
 * @returns result as string
 * @example ```lua
local res = html5.run("10 + 20") -- returns the string "30"
print(res)
local res_num = tonumber(res) -- convert to number
print(res_num - 20) -- prints 10
```
 */
export function run(code: string): string;
/**
 * Set a JavaScript interaction listener callaback from lua that will be
invoked when a user interacts with the web page by clicking, touching or typing.
The callback can then call DOM restricted actions like requesting a pointer lock,
or start playing sounds the first time the callback is invoked.
 * @param callback The interaction callback. Pass an empty function or `nil` if you no longer wish to receive callbacks.

`self`
script_instance The calling script instance

 * @example ```lua
local function on_interaction(self)
    print("on_interaction called")
    html5.set_interaction_listener(nil)
end

function init(self)
    html5.set_interaction_listener(on_interaction)
end
```
 */
export function set_interaction_listener(callback: any | undefined): void;
}

declare namespace http {
/**
 * Perform a HTTP/HTTPS request.
⚠ If no timeout value is passed, the configuration value "network.http_timeout" is used. If that is not set, the timeout value is `0` (which blocks indefinitely).
 * @param url target url
 * @param method HTTP/HTTPS method, e.g. "GET", "PUT", "POST" etc.
 * @param callback response callback function

`self`
script_instance The current script instance
`id`
hash Internal message identifier. Do not use!

 * @param headers optional table with custom headers
 * @param post_data optional data to send
 * @param options optional request options
 * @example Basic HTTP-GET request. The callback receives a table with the response
in the fields status, the response (the data) and headers (a table).
```lua
local function http_result(self, _, response)
    if response.bytes_total ~= nil then
        update_my_progress_bar(self, response.bytes_received / response.bytes_total)
    else
        print(response.status)
        print(response.response)
        pprint(response.headers)
    end
end

function init(self)
    http.request("http://www.google.com", "GET", http_result, nil, nil, { report_progress = true })
end
```
 */
export function request(url: string, method: string, callback: any, headers?: { [key: string]: string | number }, post_data?: string, options?: any): void;
export namespace request_options {
/**
 * use chunked transfer encoding for HTTPS requests larger than 16 KB; defaults to true and is unavailable on HTML5
 */
export let chunked_transfer_: boolean;
/**
 * do not return cached data for status 304; unavailable on HTML5
 */
export let ignore_cache_: boolean;
/**
 * absolute destination path; overwritten only for status 200
 */
export let path_: string;
/**
 * report transferred and total byte counts to the callback
 */
export let report_progress_: boolean;
/**
 * timeout in seconds
 */
export let timeout_: number;
}export namespace response {
/**
 * bytes transferred when progress reporting is enabled
 */
export let bytes_received_: number;
/**
 * total request size when progress reporting is enabled
 */
export let bytes_total_: number;
/**
 * full requested-file size
 */
export let document_size_: number;
/**
 * unexpected error, such as a file I/O error
 */
export let error_: string;
/**
 * response headers for status 200 or 206
 */
export let headers_: unknown;
/**
 * destination path when the response is saved to disk
 */
export let path_: string;
/**
 * requested-file end offset, inclusive
 */
export let range_end_: number;
/**
 * requested-file start offset
 */
export let range_start_: number;
/**
 * response data when it is not saved to disk
 */
export let response_: string;
/**
 * response status
 */
export let status: number;
}}

declare namespace image {
export namespace TYPE {
/**
 * RGB image type.
 */
export const TYPE_RGB: unknown;
/**
 * RGBA image type.
 */
export const TYPE_RGBA: unknown;
/**
 * Luminance image type.
 */
export const TYPE_LUMINANCE: unknown;
/**
 * Luminance-alpha image type.
 */
export const TYPE_LUMINANCE_ALPHA: unknown;
}export namespace astc_header {
/**
 * Block size on the x-axis.
 */
export let block_size_x: number;
/**
 * Block size on the y-axis.
 */
export let block_size_y: number;
/**
 * Block size on the z-axis.
 */
export let block_size_z: number;
/**
 * Image depth.
 */
export let depth: number;
/**
 * Image height.
 */
export let height: number;
/**
 * Image width.
 */
export let width: number;
}/**
 * get the header of an .astc buffer
 * @param buffer .astc file data buffer
 * @example How to get the block size and dimensions from a .astc file
```lua
local s = sys.load_resource("/assets/cat.astc")
local header = image.get_astc_header(s)
pprint(s)
```
 */
export function get_astc_header(buffer: string): {
						width: number;
						height: number;
						depth: number;
						block_size_x: number;
						block_size_y: number;
						block_size_z: number;
					} | undefined;
/**
 * Load image (PNG or JPEG) from buffer.
 * @param buffer image data buffer
 * @param options Optional loading parameters. A boolean is accepted for backwards compatibility and controls `premultiply_alpha`.
 * @example How to load an image from an URL and create a GUI texture from it:
```lua
local imgurl = "http://www.site.com/image.png"
http.request(imgurl, "GET", function(self, id, response)
        local img = image.load(response.response)
        local tx = gui.new_texture("image_node", img.width, img.height, img.type, img.buffer)
    end)
```
 */
export function load(buffer: string, options?: boolean | any): {
						width: number;
						height: number;
						type: number;
						buffer: string;
					} | undefined;
/**
 * Load image (PNG or JPEG) from a string buffer.
 * @param buffer image data buffer
 * @param options Optional loading parameters. A boolean is accepted for backwards compatibility and controls `premultiply_alpha`.
 * @example Load an image from an URL as a buffer and create a texture resource from it:
```lua
local imgurl = "http://www.site.com/image.png"
http.request(imgurl, "GET", function(self, id, response)
        local img = image.load_buffer(response.response, { flip_vertically = true })
        local tparams = {
            width  = img.width,
            height = img.height,
            type   = graphics.TEXTURE_TYPE_2D,
            format = graphics.TEXTURE_FORMAT_RGBA }

        local my_texture_id = resource.create_texture("/my_custom_texture.texturec", tparams, img.buffer)
        -- Apply the texture to a model
        go.set("/go1#model", "texture0", my_texture_id)
    end)
```
 */
export function load_buffer(buffer: string, options?: boolean | any): {
						width: number;
						height: number;
						type: number;
						buffer: string;
					} | undefined;
export namespace load_buffer_result {
/**
 * Script buffer containing the decompressed image data.
 */
export let buffer: unknown;
/**
 * Image height.
 */
export let height: number;
/**
 * Image type.
 */
export let type: unknown;
/**
 * Image width.
 */
export let width: number;
}export namespace load_options {
/**
 * Whether to flip the image contents vertically. Defaults to `false`.
 */
export let flip_vertically_: boolean;
/**
 * Whether to premultiply alpha into the color components. Defaults to `false`.
 */
export let premultiply_alpha_: boolean;
}export namespace load_result {
/**
 * Raw image data.
 */
export let buffer: string;
/**
 * Image height.
 */
export let height: number;
/**
 * Image type.
 */
export let type: unknown;
/**
 * Image width.
 */
export let width: number;
}}

declare namespace json {
/**
 * Decode a string of JSON data into a Lua table.
A Lua error is raised for syntax errors.
 * @param json json data
 * @param options optional decoding options
 * @example Converting a string containing JSON data into a Lua table:
```lua
function init(self)
    local jsonstring = '{"persons":[{"name":"John Doe"},{"name":"Darth Vader"}]}'
    local data = json.decode(jsonstring)
    pprint(data)
end
```

Results in the following printout:
```lua
{
  persons = {
    1 = {
      name = John Doe,
    }
    2 = {
      name = Darth Vader,
    }
  }
}
```
 */
export function decode(json: string, options?: any): unknown;
export namespace decode_options {
/**
 * Decode JSON `null` as json.null instead of `nil`.
 */
export let decode_null_as_userdata_: boolean;
}/**
 * Encode a lua table to a JSON string.
A Lua error is raised for syntax errors.
 * @param tbl Lua value to encode
 * @param options optional encoding options
 * @returns encoded json
 * @example Convert a lua table to a JSON string:
```lua
function init(self)
     local tbl = {
          persons = {
               { name = "John Doe"},
               { name = "Darth Vader"}
          }
     }
     local jsonstring = json.encode(tbl)
     pprint(jsonstring)
end
```

Results in the following printout:
```lua
{"persons":[{"name":"John Doe"},{"name":"Darth Vader"}]}
```
 */
export function encode(tbl: any, options?: any): string;
export namespace encode_options {
/**
 * Encode an empty table as an object instead of an array. The default is true.
 */
export let encode_empty_table_as_object_: boolean;
}/**
 * Represents the null primitive from a json file
 */
export let null_: number;
export {null_ as null};
}

declare namespace label {
/**
 * Returns the sprites and links found in the label's current layout.
Each entry contains `type`, `id`, the zero-based UTF-32 `text_offset`,
`text_length`, resolved `x`, `y`, `width`
and `height`, and an `attributes` table. The position is the lower-left
object corner relative to the label's pivot, before applying scale and rotation.
Inline resource rendering is not part of this MVP; sprites use their explicit
dimensions or a one-em square fallback.
 * @param url the label to inspect
 * @returns layout objects in source order
 * @example ```lua
local objects = label.get_layout_objects("#label")
for _, object in ipairs(objects) do
    if object.type == "link" then
        print(object.attributes.src, object.text_offset, object.text_length)
    elseif object.type == "sprite" then
        print(object.attributes.src, object.x, object.y, object.width, object.height)
    end
end
```
 */
export function get_layout_objects(url: string | hash | url): unknown;
/**
 * Gets the text from a label component
⚠ This function is deprecated. Use `go.get("#label", "text")` instead.
 * @param url the label to get the text from
 * @returns the label text
 * @example ```lua
function init(self)
    local text = go.get("#label", "text")
    print(text)
end
```
 */
export function get_text(url: string | hash | url): string;
export namespace layout_object {
/**
 * markup attributes keyed by name
 */
export let attributes: unknown;
/**
 * resolved object height
 */
export let height: number;
/**
 * the object's `id` attribute, or its generated layout object id
 */
export let id: hash;
/**
 * visible UTF-32 text length covered by the object
 */
export let text_length: number;
/**
 * zero-based UTF-32 offset in the visible text
 */
export let text_offset: number;
/**
 * object type, currently `link` or `sprite`
 */
export let type: string;
/**
 * resolved object width
 */
export let width: number;
/**
 * unscaled lower-left x-coordinate relative to the label's pivot
 */
export let x: number;
/**
 * unscaled lower-left y-coordinate relative to the label's pivot
 */
export let y: number;
}/**
 * Sets the text of a label component
⚠ This function is deprecated. Use `go.set("#label", "text", value)` instead.
⚠ This method uses the message passing that means the value will be set after `dispatch messages` step.
More information is available in the Application Lifecycle manual.
 * @param url the label that should have a constant set
 * @param text the text
 * @example ```lua
function init(self)
    go.set("#label", "text", "Hello World!")
end
```
 */
export function set_text(url: string | hash | url, text: string | number): void;
}

declare namespace liveupdate {
export namespace LIVEUPDATE {
/**
 * Mismatch between between expected bundled resources and actual bundled resources. The manifest expects a resource to be in the bundle, but it was not found in the bundle. This is typically the case when a non-excluded resource was modified between publishing the bundle and publishing the manifest.
 */
export const LIVEUPDATE_BUNDLED_RESOURCE_MISMATCH: unknown;
/**
 * Mismatch between running engine version and engine versions supported by manifest.
 */
export const LIVEUPDATE_ENGINE_VERSION_MISMATCH: unknown;
/**
 * Failed to parse manifest data buffer. The manifest was probably produced by a different engine version.
 */
export const LIVEUPDATE_FORMAT_ERROR: unknown;
/**
 * Argument was invalid
 */
export const LIVEUPDATE_INVAL: unknown;
/**
 * The handled resource is invalid.
 */
export const LIVEUPDATE_INVALID_HEADER: unknown;
/**
 * The header of the resource is invalid.
 */
export const LIVEUPDATE_INVALID_RESOURCE: unknown;
/**
 * I/O operation failed
 */
export const LIVEUPDATE_IO_ERROR: unknown;
/**
 * Memory wasn't allocated
 */
export const LIVEUPDATE_MEM_ERROR: unknown;
/**
 * Operation completed successfully.
 */
export const LIVEUPDATE_OK: unknown;
/**
 * Mismatch between scheme used to load resources. Resources are loaded with a different scheme than from manifest, for example over HTTP or directly from file. This is typically the case when running the game directly from the editor instead of from a bundle.
 */
export const LIVEUPDATE_SCHEME_MISMATCH: unknown;
/**
 * Mismatch between expected and actual integrity data for legacy liveupdate verification.
 */
export const LIVEUPDATE_SIGNATURE_MISMATCH: unknown;
/**
 * Unspecified error
 */
export const LIVEUPDATE_UNKNOWN: unknown;
/**
 * Mismatch between manifest expected version and actual version.
 */
export const LIVEUPDATE_VERSION_MISMATCH: unknown;
}/**
 * Adds a resource mount to the resource system.
After the mount succeeded, the resources are available to load. (i.e. no reboot required)
 * @param name Unique name of the mount
 * @param uri The uri of the mount, including the scheme. Currently supported schemes are 'zip' and 'archive'.
 * @param priority Priority of mount. Larger priority takes prescedence
 * @param callback Callback after the asynchronous request completed
- `name` hash Unique name of the mount
- `uri` string The uri of the mount
- `result` liveupdate.LIVEUPDATE The result of the request
 * @returns The result of the request
 * @example Add multiple mounts. Higher priority takes precedence.
```lua
liveupdate.add_mount("common", "zip:/path/to/common_stuff.zip", 10, function (self, name, uri, result) end) -- base pack
liveupdate.add_mount("levelpack_1", "zip:/path/to/levels_1_to_20.zip", 20, function (self, name, uri, result) end) -- level pack
liveupdate.add_mount("season_pack_1", "zip:/path/to/easter_pack_1.zip", 30, function (self, name, uri, result) end) -- season pack, overriding content in the other packs
```
 */
export function add_mount(name: string | hash, uri: string, priority: number, callback: any): unknown;
/**
 * Get an array of the current mounts
This can be used to determine if a new mount is needed or not
 * @returns Array of mounts
 * @example Output the current resource mounts
```lua
pprint("MOUNTS", liveupdate.get_mounts())
```

Give an output like:
```lua
DEBUG:SCRIPT: MOUNTS,
{ --[[0x119667bf0]]
  1 = { --[[0x119667c50]]
    name = hash: [liveupdate],
    uri = "zip:/device/path/to/acchives/liveupdate.zip",
    priority = 5
  },
  2 = { --[[0x119667d50]]
    name = hash: [_base],
    uri = "archive:build/default/game.dmanifest",
    priority = -10
  }
}
```
 */
export function get_mounts(): unknown;
/**
 * Checks if the bundled application was built with one or more resources
excluded from the main bundle, through a collection proxy with
`Exclude` enabled.
This value is based on metadata in the bundled manifest. It does not check
whether any live update archive has been mounted or whether the excluded
resources are currently available on device.
 * @returns true if the bundled application was built with excluded files
 * @example ```lua
if liveupdate.is_built_with_excluded_files() then
    print("The bundle expects live update content.")
end
```
 */
export function is_built_with_excluded_files(): boolean;
/**
 * Remove a mount the resource system.
Removing a mount does not affect any loaded resources.
 * @param name Unique name of the mount
 * @returns The result of the call
 * @example Add multiple mounts. Higher priority takes precedence.
```lua
liveupdate.remove_mount("season_pack_1")
```
 */
export function remove_mount(name: string | hash): unknown;
}

declare namespace material {
export namespace CONSTANT_TYPE {
/**
 * Normal matrix constant.
 */
export const CONSTANT_TYPE_NORMAL: unknown;
/**
 * Projection matrix constant.
 */
export const CONSTANT_TYPE_PROJECTION: unknown;
/**
 * Inverse projection matrix constant.
 */
export const CONSTANT_TYPE_PROJECTION_INVERSE: unknown;
/**
 * Texture matrix constant.
 */
export const CONSTANT_TYPE_TEXTURE: unknown;
/**
 * Time constant.
 */
export const CONSTANT_TYPE_TIME: unknown;
/**
 * User vector constant.
 */
export const CONSTANT_TYPE_USER: unknown;
/**
 * User color constant.
 */
export const CONSTANT_TYPE_USER_COLOR: unknown;
/**
 * User matrix constant.
 */
export const CONSTANT_TYPE_USER_MATRIX4: unknown;
/**
 * View matrix constant.
 */
export const CONSTANT_TYPE_VIEW: unknown;
/**
 * View-projection matrix constant.
 */
export const CONSTANT_TYPE_VIEWPROJ: unknown;
/**
 * Inverse view-projection matrix constant.
 */
export const CONSTANT_TYPE_VIEWPROJ_INVERSE: unknown;
/**
 * Inverse view matrix constant.
 */
export const CONSTANT_TYPE_VIEW_INVERSE: unknown;
/**
 * World matrix constant.
 */
export const CONSTANT_TYPE_WORLD: unknown;
/**
 * World-view matrix constant.
 */
export const CONSTANT_TYPE_WORLDVIEW: unknown;
/**
 * World-view-projection matrix constant.
 */
export const CONSTANT_TYPE_WORLDVIEWPROJ: unknown;
/**
 * Inverse world-view-projection matrix constant.
 */
export const CONSTANT_TYPE_WORLDVIEWPROJ_INVERSE: unknown;
/**
 * Inverse world-view matrix constant.
 */
export const CONSTANT_TYPE_WORLDVIEW_INVERSE: unknown;
/**
 * Inverse world matrix constant.
 */
export const CONSTANT_TYPE_WORLD_INVERSE: unknown;
}export namespace constant_info {
/**
 * Constant name.
 */
export let name: hash;
/**
 * Constant type.
 */
export let type: unknown;
/**
 * Constant value or values. Present for user constants.
 */
export let value_: unknown;
}export namespace constant_options {
/**
 * Constant type.
 */
export let type_: unknown;
/**
 * Constant value or values.
 */
export let value_: unknown;
}/**
 * Returns a table of all the shader constants in the material. This function will return all the shader constants
that are used in both the vertex and the fragment shaders.
 * @param path The path to the resource
 * @returns Shader constant information.
 * @example Get the shader constants from a material specified as a resource property
```lua
go.property("my_material", resource.material())

function init(self)
    local constants = material.get_constants(self.my_material)
end
```
 */
export function get_constants(path: hash | string): unknown;
/**
 * Returns a table of all the texture samplers in the material. This function will return all the texture samplers
that are used in both the vertex and the fragment shaders.
 * @param path The path to the resource
 * @returns texture sampler information
 * @example Get the texture samplers from a material specified as a resource property
```lua
go.property("my_material", resource.material())

function init(self)
    local samplers = material.get_samplers(self.my_material)
end
```
 */
export function get_samplers(path: hash | string): unknown;
/**
 * Returns a table of all the textures from the material.
 * @param path The path to the resource
 * @returns material texture information
 * @example Get the textures from a material specified as a resource property
```lua
go.property("my_material", resource.material())

function init(self)
    local textures = material.get_textures(self.my_material)
end
```
 */
export function get_textures(path: hash | string): unknown;
/**
 * Returns a table of all the vertex attributes in the material. This function will return all the vertex attributes
that are used in the vertex shader of the material.
 * @param path The path to the resource
 * @returns vertex attribute information
 * @example Get the vertex attributes from a material specified as a resource property
```lua
go.property("my_material", resource.material())

function init(self)
    local vertex_attributes = material.get_vertex_attributes(self.my_material)
end
```
 */
export function get_vertex_attributes(path: hash | string): unknown;
export namespace named_vertex_attribute_options {
/**
 * Attribute coordinate space.
 */
export let coordinate_space_: unknown;
/**
 * Attribute data type.
 */
export let data_type_: unknown;
/**
 * Attribute name.
 */
export let name: string | hash;
/**
 * Whether integer data is normalized.
 */
export let normalize_: boolean;
/**
 * Attribute semantic.
 */
export let semantic_type_: unknown;
/**
 * Attribute value.
 */
export let value_: unknown;
}export namespace sampler_info {
/**
 * Magnification filter.
 */
export let mag_filter: unknown;
/**
 * Maximum anisotropy.
 */
export let max_anisotropy: number;
/**
 * Minification filter.
 */
export let min_filter: unknown;
/**
 * Sampler name.
 */
export let name: hash;
/**
 * Sampler texture type.
 */
export let type: unknown;
/**
 * Horizontal wrap mode.
 */
export let u_wrap: unknown;
/**
 * Vertical wrap mode.
 */
export let v_wrap: unknown;
/**
 * Depth wrap mode.
 */
export let w_wrap: unknown;
}export namespace sampler_options {
/**
 * Magnification filter.
 */
export let mag_filter_: unknown;
/**
 * Maximum anisotropy.
 */
export let max_anisotropy_: number;
/**
 * Minification filter.
 */
export let min_filter_: unknown;
/**
 * Horizontal wrap mode.
 */
export let u_wrap_: unknown;
/**
 * Vertical wrap mode.
 */
export let v_wrap_: unknown;
/**
 * Depth wrap mode.
 */
export let w_wrap_: unknown;
}/**
 * Sets shader constants in a material, if the constants exist.
 * @param path The path to the resource
 * @param constants Shader constant updates keyed by constant name. Partial updates are supported.
 * @example Set a shader constant in a material specified as a resource property
```lua
go.property("my_material", resource.material())

function update(self)
    -- update the 'tint' constant
    material.set_constants(self.my_material, {
        tint = { value = vmath.vector4(1, 0, 0, 1) }
    })
    -- change the type of the 'view_proj' constant to CONSTANT_TYPE_USER_MATRIX4 so the renderer can set our custom data
    material.set_constants(self.my_material, {
        view_proj = { value = self.my_view_proj, type = material.CONSTANT_TYPE_USER_MATRIX4 }
    })
end
```
 */
export function set_constants(path: hash | string, constants: any | any): void;
/**
 * Sets texture samplers in a material, if the samplers exist. Use this function to change the settings of texture samplers.
To set actual textures that should be bound to the samplers, use the `material.set_textures` function instead.
 * @param path The path to the resource
 * @param samplers Sampler updates keyed by sampler name. Partial updates are supported.
 * @example Configures a sampler in a material specified as a resource property
```lua
go.property("my_material", resource.material())

function init(self)
    material.set_samplers(self.my_material, {
        texture_sampler = { u_wrap = graphics.TEXTURE_WRAP_REPEAT, v_wrap = graphics.TEXTURE_WRAP_MIRRORED_REPEAT }
    })
end
```
 */
export function set_samplers(path: hash | string, samplers: any | any): void;
/**
 * Sets textures in a material, if the samplers exist.
 * @param path The path to the resource
 * @param textures A table keyed by sampler name with texture resources as values.
 * @example Set a texture in a material from a resource
```lua
go.property("my_material", resource.material())
go.property("my_texture", resource.texture())

function init(self)
    material.set_textures(self.my_material, {
        my_texture = self.my_texture
    })
end
```
 */
export function set_textures(path: hash | string, textures: any | any | any): void;
/**
 * Sets vertex attributes in a material, if the vertex attributes exist.
 * @param path The path to the resource
 * @param attributes Vertex attributes keyed by name, or an array with explicit `name` fields. Partial updates are supported.
 * @example Configures a vertex attribute in a material specified as a resource property
```lua
go.property("my_material", resource.material())

function init(self)
    material.set_vertex_attributes(self.my_material, {
        tint_attribute = { value = vmath.vec4(1, 0, 0, 1), semantic_type = graphics.SEMANTIC_TYPE_COLOR },
        weights        = { value = vmath.vec4(0, 1, 0, 0), semantic_type = graphics.SEMANTIC_TYPE_NONE }
    })
end
```
 */
export function set_vertex_attributes(path: hash | string, attributes: any | any | any): void;
export namespace texture_info {
/**
 * Texture depth or layer count.
 */
export let depth: number;
/**
 * Texture usage flags.
 */
export let flags: unknown;
/**
 * Runtime texture handle.
 */
export let handle: number;
/**
 * Texture height.
 */
export let height: number;
/**
 * Mipmap count.
 */
export let mipmaps: number;
/**
 * Texture page count.
 */
export let page_count: number;
/**
 * Texture resource path, if backed by a resource.
 */
export let path_: hash;
/**
 * Texture type.
 */
export let type: unknown;
/**
 * Texture width.
 */
export let width: number;
}export namespace vertex_attribute_info {
/**
 * Attribute coordinate space.
 */
export let coordinate_space: unknown;
/**
 * Attribute data type.
 */
export let data_type: unknown;
/**
 * Attribute name.
 */
export let name: hash;
/**
 * Whether integer data is normalized.
 */
export let normalize: boolean;
/**
 * Attribute semantic.
 */
export let semantic_type: unknown;
/**
 * Attribute value.
 */
export let value: unknown;
}export namespace vertex_attribute_options {
/**
 * Attribute coordinate space.
 */
export let coordinate_space_: unknown;
/**
 * Attribute data type.
 */
export let data_type_: unknown;
/**
 * Whether integer data is normalized.
 */
export let normalize_: boolean;
/**
 * Attribute semantic.
 */
export let semantic_type_: unknown;
/**
 * Attribute value.
 */
export let value_: unknown;
}}

declare namespace model {
export namespace aabb {
/**
 * maximum local-space bounds
 */
export let max: vmath.vector3;
/**
 * minimum local-space bounds
 */
export let min: vmath.vector3;
}/**
 * Cancels all animation on a model component.
 * @param url the model for which to cancel the animation
 */
export function cancel(url: string | hash | url): void;
/**
 * Get AABB of the whole model in local coordinate space.
 * @param url the model
 * @example ```lua
model.get_aabb("#model") -> { min = vmath.vector3(-2.5, -3.0, 0), max = vmath.vector3(1.5, 5.5, 0) }
model.get_aabb("#empty") -> { min = vmath.vector3(0, 0, 0), max = vmath.vector3(0, 0, 0) }
```
 */
export function get_aabb(url: string | hash | url): {min: vmath.vector3, max: vmath.vector3};
/**
 * Returns a table of numbers with one entry per morph target on the first mesh of the model that has morph targets.
Values reflect the rig state at call time (after animation, and any active script override from model.set_blend_weights).
 * @param url the model component
 * @returns array of weight values, or empty table if the model has no morph targets
 * @example ```lua
local w = model.get_blend_weights("#model")
for i = 1, #w do
  print(i, w[i])
end
-- change the data in the table and then set the weights again
w[1] = 0.75
w[2] = 0.25
model.set_blend_weights("#model", w)
```
 */
export function get_blend_weights(url: string | hash | url): unknown;
/**
 * Gets the id of the game object that corresponds to a model skeleton bone.
The returned game object can be used for parenting and transform queries.
This function has complexity `O(n)`, where `n` is the number of bones in the model skeleton.
Game objects corresponding to a model skeleton bone can not be individually deleted.
 * @param url the model to query
 * @param bone_id id of the corresponding bone
 * @returns id of the game object
 * @example The following examples assumes that the model component has id "model".
How to parent the game object of the calling script to the "right_hand" bone of the model in a player game object:
```lua
function init(self)
    local parent = model.get_go("player#model", "right_hand")
    msg.post(".", "set_parent", {parent_id = parent})
end
```
 */
export function get_go(url: string | hash | url, bone_id: string | hash): hash;
/**
 * Get AABB of all meshes.
 * @param url the model
 * @example ```lua
model.get_mesh_aabb("#model") -> { hash("Sword") = { min = vmath.vector3(-0.5, -0.5, 0), max = vmath.vector3(0.5, 0.5, 0) }, hash("Shield") = { min = vmath.vector3(-0.5, -0.5, -0.5), max = vmath.vector3(0.5, 0.5, 0.5) } }
```
 */
export function get_mesh_aabb(url: string | hash | url): LuaMap<hash, { min: vmath.vector3, max: vmath.vector3 }>[];
/**
 * Get the enabled state of a mesh
 * @param url the model
 * @param mesh_id the id of the mesh
 * @returns true if the mesh is visible, false otherwise
 * @example ```lua
function init(self)
    if model.get_mesh_enabled("#model", "Sword") then
       -- set properties specific for the sword
       self.weapon_properties = game.data.weapons["Sword"]
    end
end
```
 */
export function get_mesh_enabled(url: string | hash | url, mesh_id: string | hash | url): boolean;
/**
 * Plays an animation on a model component with specified playback
mode and parameters.
An optional completion callback function can be provided that will be called when
the animation has completed playing. If no function is provided,
a model_animation_done message is sent to the script that started the animation.
⚠ The callback is not called (or message sent) if the animation is
cancelled with model.cancel. The callback is called (or message sent) only for
animations that play with the following playback modes:

`go.PLAYBACK_ONCE_FORWARD`
`go.PLAYBACK_ONCE_BACKWARD`
`go.PLAYBACK_ONCE_PINGPONG`

 * @param url the model for which to play the animation
 * @param anim_id id of the animation to play
 * @param playback playback mode of the animation
 * @param play_properties optional playback properties
 * @param complete_function function to call when the animation has completed.

`self`
script_instance The current script instance.
`message_id`
hash The name of the completion message, `"model_animation_done"`.
`message`
message.model.model_animation_done Information about the completion.
`sender`
url The invoker of the callback: the model component.

 * @example The following examples assumes that the model has id "model".
How to play the "jump" animation followed by the "run" animation:
```lua
local function anim_done(self, message_id, message, sender)
  if message_id == hash("model_animation_done") then
    if message.animation_id == hash("jump") then
      -- open animation done, chain with "run"
      local properties = { blend_duration = 0.2 }
      model.play_anim(url, "run", go.PLAYBACK_LOOP_FORWARD, properties, anim_done)
    end
  end
end

function init(self)
    local url = msg.url("#model")
    local play_properties = { blend_duration = 0.1 }
    -- first blend during 0.1 sec into the jump, then during 0.2 s into the run animation
    model.play_anim(url, "jump", go.PLAYBACK_ONCE_FORWARD, play_properties, anim_done)
end
```
 */
export function play_anim(url: string | hash | url, anim_id: string | hash, playback: any, play_properties?: { blend_duration?: number; offset?: number; playback_rate?: number }, complete_function?: any): void;
export namespace play_properties {
/**
 * duration of a linear blend from the current animation
 */
export let blend_duration_: number;
/**
 * normalized initial animation cursor
 */
export let offset_: number;
/**
 * positive animation playback rate
 */
export let playback_rate_: number;
}/**
 * Resets a shader constant for a model component.
The constant must be defined in the material assigned to the model.
Resetting a constant through this function implies that the value defined in the material will be used.
Which model to reset a constant for is identified by the URL.
 * @param url the model that should have a constant reset.
 * @param constant name of the constant.
 * @example The following examples assumes that the model has id "model" and that the default-material in builtins is used, which defines the constant "tint".
If you assign a custom material to the model, you can reset the constants defined there in the same manner.
How to reset the tinting of a model:
```lua
function init(self)
    model.reset_constant("#model", "tint")
end
```
 */
export function reset_constant(url: string | hash | url, constant: string | hash): void;
/**
 * Copies numeric values from `weights` into each morph target slot for every mesh on the model that has morph targets.
At most as many weights are applied as each mesh has morph targets; extra entries in the table are ignored.
Missing weights leave the tail zero-filled for meshes with more targets than entries.
The override is re-applied every frame after animations run, until cleared by omitting `weights` or passing `nil`.
To reset the weights, use `model.set_blend_weights(url)` or `model.set_blend_weights(url, nil)`.
 * @param url the model component
 * @param weights array of weight values (1-based indices). Omit or pass `nil` to clear the override and return morphs to animation only
 * @example ```lua
-- set the weights for the first 4 morph targets
model.set_blend_weights("#model", { 0, 1, 0.5, 0 })
-- clear the override, animation will continue if the weights are driven by an animation
model.set_blend_weights("#model") -- clear script override
```
 */
export function set_blend_weights(url: string | hash | url, weights?: any | undefined): void;
/**
 * Enable or disable visibility of a mesh
 * @param url the model
 * @param mesh_id the id of the mesh
 * @param enabled true if the mesh should be visible, false if it should be hideen
 * @example ```lua
function init(self)
    model.set_mesh_enabled("#model", "Sword", false) -- hide the sword
    model.set_mesh_enabled("#model", "Axe", true)    -- show the axe
end
```
 */
export function set_mesh_enabled(url: string | hash | url, mesh_id: string | hash | url, enabled: boolean): void;
}

declare namespace msg {
/**
 * Post a message to a receiving URL. The most common case is to send messages
to a component. If the component part of the receiver is omitted, the message
is broadcast to all components in the game object.
The following receiver shorthands are available:

`"."` the current game object
`"#"` the current component

⚠ There is a 2 kilobyte limit to the message parameter table size.
 * @param receiver The receiver must be a string in URL-format, a URL object or a hashed string.
 * @param message_id The id must be a string or a hashed string.
 * @param message a lua table with message parameters to send.
 * @example Send "enable" to the sprite "my_sprite" in "my_gameobject":
```lua
msg.post("my_gameobject#my_sprite", "enable")
```

Send a "my_message" to an url with some additional data:
```lua
local params = {my_parameter = "my_value"}
msg.post(my_url, "my_message", params)
```
 */
export function post(receiver: string | url | hash, message_id: string | hash, message?: any | undefined): void;
export namespace url {
/**
 * fragment component
 */
export let fragment: hash;
/**
 * path component
 */
export let path: hash;
/**
 * socket component
 */
export let socket: hash;
}/**
 * This is equivalent to `msg.url(nil)` or `msg.url("#")`, which creates an url to the current
script component.
 * @returns a new URL
 * @example Create a new URL which will address the current script:
```lua
local my_url = msg.url()
print(my_url) --> url: [current_collection:/my_instance#my_component]
```
 */
export function url(): url;
/**
 * The format of the string must be `[socket:][path][#fragment]`, which is similar to a HTTP URL.
When addressing instances:

`socket` is the name of a valid world (a collection)
`path` is the id of the instance, which can either be relative the instance of the calling script or global
`fragment` would be the id of the desired component

In addition, the following shorthands are available:

`"."` the current game object
`"#"` the current component

 * @param urlstring string to create the url from
 * @returns a new URL
 * @example ```lua
local my_url = msg.url("#my_component")
print(my_url) --> url: [current_collection:/my_instance#my_component]

local my_url = msg.url("my_collection:/my_sub_collection/my_instance#my_component")
print(my_url) --> url: [my_collection:/my_sub_collection/my_instance#my_component]

local my_url = msg.url("my_socket:")
print(my_url) --> url: [my_collection:]
```
 */
export function url(urlstring: string): url;
/**
 * creates a new URL from separate arguments
 * @param socket socket of the URL
 * @param path path of the URL
 * @param fragment fragment of the URL
 * @returns a new URL
 * @example ```lua
local my_socket = "main" -- specify by valid name
local my_path = hash("/my_collection/my_gameobject") -- specify as string or hash
local my_fragment = "component" -- specify as string or hash
local my_url = msg.url(my_socket, my_path, my_fragment)

print(my_url) --> url: [main:/my_collection/my_gameobject#component]
print(my_url.socket) --> 786443 (internal numeric value)
print(my_url.path) --> hash: [/my_collection/my_gameobject]
print(my_url.fragment) --> hash: [component]
```
 */
export function url(socket?: string | hash, path?: string | hash, fragment?: string | hash): url;
}declare namespace msg {
export type generic_message = { [key: string|number]: unknown };
}

declare namespace particlefx {
export namespace EMITTER_STATE {
/**
 * postspawn state The emitter is not spawning any particles, but has particles that are still alive.
 */
export const EMITTER_STATE_POSTSPAWN: unknown;
/**
 * prespawn state The emitter will be in this state when it has been started but before spawning any particles. Normally the emitter is in this state for a short time, depending on if a start delay has been set for this emitter or not.
 */
export const EMITTER_STATE_PRESPAWN: unknown;
/**
 * sleeping state The emitter does not have any living particles and will not spawn any particles in this state.
 */
export const EMITTER_STATE_SLEEPING: unknown;
/**
 * spawning state The emitter is spawning particles.
 */
export const EMITTER_STATE_SPAWNING: unknown;
}/**
 * Starts playing a particle FX component.
Particle FX started this way need to be manually stopped through `particlefx.stop()`.
Which particle FX to play is identified by the URL.
⚠ A particle FX will continue to emit particles even if the game object the particle FX component belonged to is deleted. You can call `particlefx.stop()` to stop it from emitting more particles.
 * @param url the particle fx that should start playing.
 * @param emitter_state_function optional callback function that will be called when an emitter attached to this particlefx changes state.
 * @example How to play a particle fx when a game object is created.
The callback receives the hash of the path to the particlefx, the hash of the id
of the emitter, and the new state of the emitter as particlefx.EMITTER_STATE_.
```lua
local function emitter_state_change(self, id, emitter, state)
  if emitter == hash("exhaust") and state == particlefx.EMITTER_STATE_POSTSPAWN then
    -- exhaust is done spawning particles...
  end
end

function init(self)
    particlefx.play("#particlefx", emitter_state_change)
end
```
 */
export function play(url: string | hash | url, emitter_state_function?: any): void;
/**
 * Resets a shader constant for a particle FX component emitter.
The constant must be defined in the material assigned to the emitter.
Resetting a constant through this function implies that the value defined in the material will be used.
Which particle FX to reset a constant for is identified by the URL.
 * @param url the particle FX that should have a constant reset
 * @param emitter the id of the emitter
 * @param constant the name of the constant
 * @example The following examples assumes that the particle FX has id "particlefx", it
contains an emitter with the id "emitter" and that the default-material in builtins is used, which defines the constant "tint".
If you assign a custom material to the sprite, you can reset the constants defined there in the same manner.
How to reset the tinting of particles from an emitter:
```lua
function init(self)
    particlefx.reset_constant("#particlefx", "emitter", "tint")
end
```
 */
export function reset_constant(url: string | hash | url, emitter: string | hash, constant: string | hash): void;
/**
 * Sets a shader constant for a particle FX component emitter.
The constant must be defined in the material assigned to the emitter.
Setting a constant through this function will override the value set for that constant in the material.
The value will be overridden until particlefx.reset_constant is called.
Which particle FX to set a constant for is identified by the URL.
 * @param url the particle FX that should have a constant set
 * @param emitter the id of the emitter
 * @param constant the name of the constant
 * @param value the value of the constant
 * @example The following examples assumes that the particle FX has id "particlefx", it
contains an emitter with the id "emitter" and that the default-material in builtins is used, which defines the constant "tint".
If you assign a custom material to the sprite, you can reset the constants defined there in the same manner.
How to tint particles from an emitter red:
```lua
function init(self)
    particlefx.set_constant("#particlefx", "emitter", "tint", vmath.vector4(1, 0, 0, 1))
end
```
 */
export function set_constant(url: string | hash | url, emitter: string | hash, constant: string | hash, value: vmath.vector4): void;
/**
 * Stops a particle FX component from playing.
Stopping a particle FX does not remove already spawned particles.
Which particle FX to stop is identified by the URL.
 * @param url the particle fx that should stop playing
 * @param options options used when stopping the particle fx
 * @example How to stop a particle fx when a game object is deleted and immediately also clear
any spawned particles:
```lua
function final(self)
    particlefx.stop("#particlefx", { clear = true })
end
```
 */
export function stop(url: string | hash | url, options?: { clear: boolean }): void;
export namespace stop_options {
/**
 * Instantly clear spawned particles.
 */
export let clear_: boolean;
}}

declare namespace physics {
export namespace JOINT_TYPE {
/**
 * Fixed joint; uses `max_length` from physics.joint_properties.
 */
export const JOINT_TYPE_FIXED: unknown;
/**
 * Hinge joint; uses the angular-limit and motor fields from physics.joint_properties.
 */
export const JOINT_TYPE_HINGE: unknown;
/**
 * Slider joint; uses the translation-limit and motor fields from physics.joint_properties.
 */
export const JOINT_TYPE_SLIDER: unknown;
/**
 * Spring joint; uses `length`, `frequency`, and `damping` from physics.joint_properties.
 */
export const JOINT_TYPE_SPRING: unknown;
/**
 * Weld joint; uses `reference_angle`, `frequency`, and `damping` from physics.joint_properties.
 */
export const JOINT_TYPE_WELD: unknown;
/**
 * Wheel joint; uses the axis, motor, frequency, and damping fields from physics.joint_properties.
 */
export const JOINT_TYPE_WHEEL: unknown;
}export namespace SHAPE_TYPE {
/**
 * Box shape.
 */
export const SHAPE_TYPE_BOX: unknown;
/**
 * Capsule shape; supported only by 3D physics.
 */
export const SHAPE_TYPE_CAPSULE: unknown;
/**
 * Convex hull shape.
 */
export const SHAPE_TYPE_HULL: unknown;
/**
 * Triangle mesh shape; supported only by the Bullet 3D backend.
 */
export const SHAPE_TYPE_MESH: unknown;
/**
 * Sphere shape.
 */
export const SHAPE_TYPE_SPHERE: unknown;
}/**
 * Create a physics joint between two collision object components.
Note: Currently only supported in 2D physics.
 * @param joint_type the joint type
 * @param collisionobject_a first collision object
 * @param joint_id id of the joint
 * @param position_a local position where to attach the joint on the first collision object
 * @param collisionobject_b second collision object
 * @param position_b local position where to attach the joint on the second collision object
 * @param properties optional joint-specific properties
 */
export function create_joint(joint_type: any, collisionobject_a: string | hash | url, joint_id: string | hash, position_a: vmath.vector3, collisionobject_b: string | hash | url, position_b: vmath.vector3, properties?: { [key: string]: number | boolean | vmath.vector3 } | LuaMap<string, number | boolean | vmath.vector3>): void;
/**
 * Destroy an already physics joint. The joint has to be created before a
destroy can be issued.
Note: Currently only supported in 2D physics.
 * @param collisionobject collision object where the joint exist
 * @param joint_id id of the joint
 */
export function destroy_joint(collisionobject: string | hash | url, joint_id: string | hash): void;
/**
 * Get the gravity in runtime. The gravity returned is not global, it will return
the gravity for the collection that the function is called from.
Note: For 2D physics the z component will always be zero.
 * @returns gravity vector of collection
 * @example ```lua
function init(self)
    local gravity = physics.get_gravity()
    -- Inverse gravity!
    gravity = -gravity
    physics.set_gravity(gravity)
end
```
 */
export function get_gravity(): vmath.vector3;
/**
 * Returns the group name of a collision object as a hash.
 * @param url the collision object to return the group of.
 * @returns hash value of the group.
 * @example ```lua
local function check_is_enemy()
    local group = physics.get_group("#collisionobject")
    return group == hash("enemy")
end
```
 */
export function get_group(url: string | hash | url): hash;
/**
 * Get a table for properties for a connected joint. The joint has to be created before
properties can be retrieved.
Note: Currently only supported in 2D physics.
 * @param collisionobject collision object where the joint exist
 * @param joint_id id of the joint
 */
export function get_joint_properties(collisionobject: string | hash | url, joint_id: string | hash): { [key: string]: number | boolean | vmath.vector3 };
/**
 * Get the reaction force for a joint. The joint has to be created before
the reaction force can be calculated.
Note: Currently only supported in 2D physics.
 * @param collisionobject collision object where the joint exist
 * @param joint_id id of the joint
 * @returns reaction force for the joint
 */
export function get_joint_reaction_force(collisionobject: string | hash | url, joint_id: string | hash): vmath.vector3;
/**
 * Get the reaction torque for a joint. The joint has to be created before
the reaction torque can be calculated.
Note: Currently only supported in 2D physics.
 * @param collisionobject collision object where the joint exist
 * @param joint_id id of the joint
 * @returns the reaction torque on bodyB in N*m.
 */
export function get_joint_reaction_torque(collisionobject: string | hash | url, joint_id: string | hash): number;
/**
 * Returns true if the specified group is set in the mask of a collision
object, false otherwise.
 * @param url the collision object to check the mask of.
 * @param group the name of the group to check for.
 * @returns boolean value of the maskbit. 'true' if present, 'false' otherwise.
 * @example ```lua
local function is_invincible()
    -- check if the collisionobject would collide with the "bullet" group
    local invincible = physics.get_maskbit("#collisionobject", "bullet")
    return invincible
end
```
 */
export function get_maskbit(url: string | hash | url, group: string): boolean;
/**
 * Gets collision shape data from a collision object. Dimensions are in game units,
independent of the `physics.scale` setting.
 * @param url the collision object.
 * @param shape the name of the shape to get data for.
 * @example ```lua
local function get_shape_meta()
    local sphere = physics.get_shape("#collisionobject", "my_sphere_shape")
    -- returns a table with sphere.diameter
    return sphere
end
```
 */
export function get_shape(url: string | hash | url, shape: string | hash): {type: number, diameter?: number, height?: number, dimensions?: vmath.vector3};
export namespace joint_properties {
/**
 * whether the connected objects should collide
 */
export let collide_connected_: boolean;
/**
 * Damping ratio, where zero is no damping and one is critical damping.
 */
export let damping_: number;
/**
 * Whether joint limits are enabled.
 */
export let enable_limit_: boolean;
/**
 * Whether the joint motor is enabled.
 */
export let enable_motor_: boolean;
/**
 * Mass-spring-damper frequency in Hertz; zero disables softness.
 */
export let frequency_: number;
/**
 * Natural spring length between the anchor points.
 */
export let length_: number;
/**
 * Local translation unit axis in the first body.
 */
export let local_axis_a_: vmath.vector3;
/**
 * Lower angular limit in radians.
 */
export let lower_angle_: number;
/**
 * Lower translation limit, usually in meters.
 */
export let lower_translation_: number;
/**
 * Maximum fixed-joint rope length.
 */
export let max_length_: number;
/**
 * Maximum motor force used to reach the desired speed.
 */
export let max_motor_force_: number;
/**
 * Maximum motor torque used to reach the desired speed, usually in N-m.
 */
export let max_motor_torque_: number;
/**
 * Desired motor speed.
 */
export let motor_speed_: number;
/**
 * Angle of the second body relative to the first body, in radians.
 */
export let reference_angle_: number;
/**
 * Upper angular limit in radians.
 */
export let upper_angle_: number;
/**
 * Upper translation limit, usually in meters.
 */
export let upper_translation_: number;
}export namespace joint_properties_info {
/**
 * whether the connected objects collide
 */
export let collide_connected: boolean;
/**
 * damping ratio
 */
export let damping_: number;
/**
 * whether limits are enabled
 */
export let enable_limit_: boolean;
/**
 * whether the motor is enabled
 */
export let enable_motor_: boolean;
/**
 * spring frequency
 */
export let frequency_: number;
/**
 * Read-only current hinge angle in radians.
 */
export let joint_angle_: number;
/**
 * Read-only current hinge angular speed or slider/wheel translation speed.
 */
export let joint_speed_: number;
/**
 * Read-only current slider or wheel translation, usually in meters.
 */
export let joint_translation_: number;
/**
 * spring length
 */
export let length_: number;
/**
 * local joint axis
 */
export let local_axis_a_: vmath.vector3;
/**
 * lower angular limit
 */
export let lower_angle_: number;
/**
 * lower translation limit
 */
export let lower_translation_: number;
/**
 * fixed-joint maximum length
 */
export let max_length_: number;
/**
 * maximum motor force
 */
export let max_motor_force_: number;
/**
 * maximum motor torque
 */
export let max_motor_torque_: number;
/**
 * motor speed
 */
export let motor_speed_: number;
/**
 * reference angle
 */
export let reference_angle_: number;
/**
 * upper angular limit
 */
export let upper_angle_: number;
/**
 * upper translation limit
 */
export let upper_translation_: number;
}/**
 * Ray casts are used to test for intersections against collision objects in the physics world.
Collision objects of types kinematic, dynamic and static are tested against. Trigger objects
do not intersect with ray casts.
Which collision objects to hit is filtered by their collision groups and can be configured
through `groups`.
NOTE: Ray casts will ignore collision objects that contain the starting point of the ray. This is a limitation in Box2D.
 * @param from the world position of the start of the ray
 * @param to the world position of the end of the ray
 * @param groups a lua table containing the hashed groups for which to test collisions against
 * @param options optional ray-cast options
 * @example How to perform a ray cast synchronously:
```lua
function init(self)
    self.groups = {hash("world"), hash("enemy")}
end

function update(self, dt)
    -- request ray cast
    local result = physics.raycast(from, to, self.groups, {all=true})
    if result ~= nil then
        -- act on the hit (see 'ray_cast_response')
        for _,result in ipairs(results) do
            handle_result(result)
        end
    end
end
```
 */
export function raycast(from: vmath.vector3, to: vmath.vector3, groups: hash[] | LuaSet<hash>, options?: { all: boolean }): { fraction: number, position: vmath.vector3, normal: vmath.vector3, id: hash, group: hash, request_id: number } | undefined;
/**
 * Ray casts are used to test for intersections against collision objects in the physics world.
Collision objects of types kinematic, dynamic and static are tested against. Trigger objects
do not intersect with ray casts.
Which collision objects to hit is filtered by their collision groups and can be configured
through `groups`.
The actual ray cast will be performed during the physics-update.

If an object is hit, the result will be reported via a ray_cast_response message.
If there is no object hit, the result will be reported via a ray_cast_missed message.

NOTE: Ray casts will ignore collision objects that contain the starting point of the ray. This is a limitation in Box2D.
 * @param from the world position of the start of the ray
 * @param to the world position of the end of the ray
 * @param groups a lua table containing the hashed groups for which to test collisions against
 * @param request_id a number in range [0,255]. It will be sent back in the response for identification, 0 by default
 * @example How to perform a ray cast asynchronously:
```lua
function init(self)
    self.my_groups = {hash("my_group1"), hash("my_group2")}
end

function update(self, dt)
    -- request ray cast
    physics.raycast_async(my_start, my_end, self.my_groups)
end

function on_message(self, message_id, message, sender)
    -- check for the response
    if message_id == hash("ray_cast_response") then
        -- act on the hit
    elseif message_id == hash("ray_cast_missed") then
        -- act on the miss
    end
end
```
 */
export function raycast_async(from: vmath.vector3, to: vmath.vector3, groups: hash[] | LuaSet<hash>, request_id?: number): void;
export namespace raycast_options {
/**
 * Return every hit instead of only the closest hit.
 */
export let all_: boolean;
}/**
 * Only one physics world event listener can be set at a time.
 * @param callback A callback that receives information about all physics interactions in this physics world. Pass `nil` to remove the listener.

`self`
script_instance The calling script instance
`events`
physics.event[] An array of event tables. Each event table contains a `type` field with the hashed name of one of these messages, together with fields specific to that event type:


contact_point_event
collision_event
trigger_event
ray_cast_response
ray_cast_missed

 * @example ```lua
local function physics_world_listener(self, events)
  for _,event in ipairs(events) do
      local event_type = event["type"]
      if event_type == hash("contact_point_event") then
          pprint(event)
          -- {
          --  distance = 2.1490633487701,
          --  applied_impulse = 0
          --  a = { --[[0x113f7c6c0]]
          --    group = hash: [box],
          --    id = hash: [/box]
          --    mass = 0,
          --    normal = vmath.vector3(0.379, 0.925, -0),
          --    position = vmath.vector3(517.337, 235.068, 0),
          --    instance_position = vmath.vector3(480, 144, 0),
          --    relative_velocity = vmath.vector3(-0, -0, -0),
          --  },
          --  b = { --[[0x113f7c840]]
          --    group = hash: [circle],
          --    id = hash: [/circle]
          --    mass = 0,
          --    normal = vmath.vector3(-0.379, -0.925, 0),
          --    position = vmath.vector3(517.337, 235.068, 0),
          --    instance_position = vmath.vector3(-0.0021, 0, -0.0022),
          --    relative_velocity = vmath.vector3(0, 0, 0),
          --  },
          -- }
      elseif event_type == hash("collision_event") then
          pprint(event)
          -- {
          --  a = {
          --          group = hash: [default],
          --          position = vmath.vector3(183, 666, 0),
          --          id = hash: [/go1]
          --      },
          --  b = {
          --          group = hash: [default],
          --          position = vmath.vector3(185, 704.05865478516, 0),
          --          id = hash: [/go2]
          --      }
          -- }
      elseif event_type ==  hash("trigger_event") then
          pprint(event)
          -- {
          --  enter = true,
          --  b = {
          --      group = hash: [default],
          --      id = hash: [/go2]
          --  },
          --  a = {
          --      group = hash: [default],
          --      id = hash: [/go1]
          --  }
          -- },
      elseif event_type ==  hash("ray_cast_response") then
          pprint(event)
          --{
          --  group = hash: [default],
          --  request_id = 0,
          --  position = vmath.vector3(249.92222595215, 249.92222595215, 0),
          --  fraction = 0.68759721517563,
          --  normal = vmath.vector3(0, 1, 0),
          --  id = hash: [/go]
          -- }
      elseif event_type ==  hash("ray_cast_missed") then
          pprint(event)
          -- {
          --  request_id = 0
          --},
      end
end

function init(self)
    physics.set_event_listener(physics_world_listener)
end
```
 */
export function set_event_listener(callback: any | undefined): void;
/**
 * Set the gravity in runtime. The gravity change is not global, it will only affect
the collection that the function is called from.
Note: For 2D physics the z component of the gravity vector will be ignored.
 * @param gravity the new gravity vector
 * @example ```lua
function init(self)
    -- Set "upside down" gravity for this collection.
    physics.set_gravity(vmath.vector3(0, 10.0, 0))
end
```
 */
export function set_gravity(gravity: vmath.vector3): void;
/**
 * Updates the group property of a collision object to the specified
string value. The group name should exist i.e. have been used in
a collision object in the editor.
 * @param url the collision object affected.
 * @param group the new group name to be assigned.
 * @example ```lua
local function change_collision_group()
     physics.set_group("#collisionobject", "enemy")
end
```
 */
export function set_group(url: string | hash | url, group: hash | string): void;
/**
 * Flips the collision shapes horizontally for a collision object
 * @param url the collision object that should flip its shapes
 * @param flip `true` if the collision object should flip its shapes, `false` if not
 * @example ```lua
function init(self)
    self.fliph = true -- set on some condition
    physics.set_hflip("#collisionobject", self.fliph)
end
```
 */
export function set_hflip(url: string | hash | url, flip: boolean): void;
/**
 * Updates the properties for an already connected joint. The joint has to be created before
properties can be changed.
Note: Currently only supported in 2D physics.
 * @param collisionobject collision object where the joint exist
 * @param joint_id id of the joint
 * @param properties joint specific properties table
Note: The `collide_connected` field cannot be updated/changed after a connection has been made.
 */
export function set_joint_properties(collisionobject: string | hash | url, joint_id: string | hash, properties: { [key: string]: number | boolean | vmath.vector3 } | LuaMap<string, number | boolean | vmath.vector3>): void;
/**
 * Sets or clears the masking of a group (maskbit) in a collision object.
 * @param url the collision object to change the mask of.
 * @param group the name of the group (maskbit) to modify in the mask.
 * @param maskbit boolean value of the new maskbit. 'true' to enable, 'false' to disable.
 * @example ```lua
local function make_invincible()
    -- no longer collide with the "bullet" group
    physics.set_maskbit("#collisionobject", "bullet", false)
end
```
 */
export function set_maskbit(url: string | hash | url, group: hash | string, maskbit: boolean): void;
/**
 * Sets collision shape data for a collision object. Dimensions are in game units,
independent of the `physics.scale` setting. Please note that updating data in 3D
can be quite costly for box and capsules. Because of the physics engine, the cost
comes from having to recreate the shape objects when certain shapes needs to be updated.
 * @param url the collision object.
 * @param shape the name of the shape to get data for.
 * @param table updated collision shape data
Hull and mesh geometry cannot be changed with this function.
 * @example ```lua
local function set_shape_data()
    -- set capsule shape data
    local data = {}
    data.type = physics.SHAPE_TYPE_CAPSULE
    data.diameter = 10
    data.height = 20
    physics.set_shape("#collisionobject", "my_capsule_shape", data)

    -- set sphere shape data
    data = {}
    data.type = physics.SHAPE_TYPE_SPHERE
    data.diameter = 10
    physics.set_shape("#collisionobject", "my_sphere_shape", data)

    -- set box shape data
    data = {}
    data.type = physics.SHAPE_TYPE_BOX
    data.dimensions = vmath.vector3(10, 10, 5)
    physics.set_shape("#collisionobject", "my_box_shape", data)
end
```
 */
export function set_shape(url: string | hash | url, shape: string | hash, table: { type: number; diameter?: number; height?: number; dimensions?: vmath.vector3 }): void;
/**
 * Flips the collision shapes vertically for a collision object
 * @param url the collision object that should flip its shapes
 * @param flip `true` if the collision object should flip its shapes, `false` if not
 * @example ```lua
function init(self)
    self.flipv = true -- set on some condition
    physics.set_vflip("#collisionobject", self.flipv)
end
```
 */
export function set_vflip(url: string | hash | url, flip: boolean): void;
export namespace shape_data {
/**
 * sphere diameter or capsule pole diameter
 */
export let diameter_: number;
/**
 * box dimensions
 */
export let dimensions_: vmath.vector3;
/**
 * capsule height
 */
export let height_: number;
/**
 * shape type
 */
export let type: unknown;
}/**
 * The function recalculates the density of each shape based on the total area of all shapes and the specified mass, then updates the mass of the body accordingly.
Note: Currently only supported in 2D physics.
 * @param collisionobject the collision object whose mass needs to be updated.
 * @param mass the new mass value to set for the collision object.
 * @example ```lua
 physics.update_mass("#collisionobject", 14)
```
 */
export function update_mass(collisionobject: string | hash | url, mass: number): void;
/**
 * Collision objects tend to fall asleep when inactive for a small period of time for
efficiency reasons. This function wakes them up.
 * @param url the collision object to wake.
 * @example ```lua
function on_input(self, action_id, action)
    if action_id == hash("test") and action.pressed then
        physics.wakeup("#collisionobject")
    end
end
```
 */
export function wakeup(url: string | hash | url): void;
export namespace physics {
export namespace collision_info {
/**
 * object collision group
 */
export let group: hash;
/**
 * object identifier
 */
export let id: hash;
/**
 * object position in world space
 */
export let position: vmath.vector3;
}export namespace contact_point_info {
/**
 * object collision group
 */
export let group: hash;
/**
 * object identifier
 */
export let id: hash;
/**
 * object position in world space
 */
export let instance_position: vmath.vector3;
/**
 * object mass in kilograms
 */
export let mass: number;
/**
 * contact normal pointing from the other object toward this object
 */
export let normal: vmath.vector3;
/**
 * contact point position in world space
 */
export let position: vmath.vector3;
/**
 * object velocity relative to the other object
 */
export let relative_velocity: vmath.vector3;
}export namespace trigger_info {
/**
 * object collision group
 */
export let group: hash;
/**
 * object identifier
 */
export let id: hash;
}}
}

declare namespace profiler {
export namespace MODE {
/**
 * pause on the currently displayed frame
 */
export const MODE_PAUSE: unknown;
/**
 * record incoming frames to the recording buffer
 */
export const MODE_RECORD: unknown;
/**
 * continuously show the latest frame
 */
export const MODE_RUN: unknown;
/**
 * pause on the displayed frame, replacing it when a slower frame arrives
 */
export const MODE_SHOW_PEAK_FRAME: unknown;
}export namespace VIEW_MODE {
/**
 * show all profiler details
 */
export const VIEW_MODE_FULL: unknown;
/**
 * show only the header with FPS counters and profiler mode
 */
export const VIEW_MODE_MINIMIZED: unknown;
}/**
 * logs the current frame to the console
 * @example ```lua
profiler.dump_frame()
```
 */
export function dump_frame(): void;
/**
 * The profiler is a real-time tool that shows the numbers of milliseconds spent
in each scope per frame as well as counters. The profiler is very useful for
tracking down performance and resource problems.
 * @param enabled true to enable, false to disable
 * @example ```lua
-- Show the profiler UI
profiler.enable(true)
```
 */
export function enable(enabled: boolean): void;
/**
 * Creates and shows or hides and destroys the on-sceen profiler ui
The profiler is a real-time tool that shows the numbers of milliseconds spent
in each scope per frame as well as counters. The profiler is very useful for
tracking down performance and resource problems.
 * @param enabled true to enable, false to disable
 * @example ```lua
-- Show the profiler UI
profiler.enable_ui(true)
```
 */
export function enable_ui(enabled: boolean): void;
/**
 * Get the percent of CPU usage by the application, as reported by the OS.
⚠ This function is not available on 🌎 HTML5.
For some platforms (🤖 Android, 🐧 Linux and 🪟 Windows), this information is only available
by default in the debug version of the engine. It can be enabled in release version as well
by checking `track_cpu` under `profiler` in the `game.project` file.
(This means that the engine will sample the CPU usage in intervalls during execution even in release mode.)
 * @returns of CPU used by the application
 */
export function get_cpu_usage(): number;
/**
 * Get the detailed amount of memory used by the application in bytes, as reported by the platform.
The values are gathered from internal OS functions which correspond to the following;



OS
Value




 iOS🍎 MacOS🤖Android🐧 Linux
Resident memory


🪟 Windows
Working set


🌎 HTML5
Allocated bytes reported by `mallinfo().uordblks`



 * @returns used by the application
 * @example Get memory usage before and after loading a collection:
```lua
print(profiler.get_memory_usage())
msg.post("#collectionproxy", "load")
...
print(profiler.get_memory_usage()) -- will report a higher number than the initial call
```
 */
export function get_memory_usage(): number;
/**
 * Send a text to the connected profiler
 * @param text the string to send to the connected profiler
 * @example ```lua
profiler.log_text("Event: " .. name)
```
 */
export function log_text(text: string): void;
/**
 * Get the number of recorded frames in the on-screen profiler ui recording buffer
 * @returns the number of recorded frames, zero if on-screen profiler is disabled
 * @example ```lua
-- Show the last recorded frame
local recorded_frame_count = profiler.recorded_frame_count()
profiler.view_recorded_frame(recorded_frame_count)
```
 */
export function recorded_frame_count(): number;
/**
 * Starts a profile scope.
 * @param name The name of the scope
 * @example ```lua
-- Go back one frame
profiler.scope_begin("test_function")
  test_function()
profiler.scope_end()
```
 */
export function scope_begin(name: string): void;
/**
 * End the current profile scope.
 */
export function scope_end(): void;
/**
 * Set the on-screen profile mode - run, pause, record or show peak frame
 * @param mode the mode to set the ui profiler in
To stop recording, switch to a different mode such as `MODE_PAUSE` or `MODE_RUN`.
You can also use the `view_recorded_frame` function to display a recorded frame. Doing so stops the recording as well.
Every time you switch to recording mode the recording buffer is cleared.
 * @example ```lua
function start_recording()
     profiler.set_ui_mode(profiler.MODE_RECORD)
end

function stop_recording()
     profiler.set_ui_mode(profiler.MODE_PAUSE)
end
```
 */
export function set_ui_mode(mode: any): void;
/**
 * Set the on-screen profile view mode - minimized or expanded
 * @param mode the view mode to set the ui profiler in
 * @example ```lua
-- Minimize the profiler view
profiler.set_ui_view_mode(profiler.VIEW_MODE_MINIMIZED)
```
 */
export function set_ui_view_mode(mode: any): void;
/**
 * Shows or hides the time the engine waits for vsync in the on-screen profiler
Each frame the engine waits for vsync and depending on your vsync settings and how much time
your game logic takes this time can dwarf the time in the game logic making it hard to
see details in the on-screen profiler graph and lists.
Also, by hiding this the FPS times in the header show the time spent each time excuding the
time spent waiting for vsync. This shows you how long time your game is spending actively
working each frame.
This setting also effects the display of recorded frames but does not affect the actual
recorded frames so it is possible to toggle this on and off when viewing recorded frames.
By default the vsync wait times is displayed in the profiler.
 * @param visible true to include it in the display, false to hide it.
 * @example ```lua
-- Exclude frame wait time form the profiler ui
profiler.set_ui_vsync_wait_visible(false)
```
 */
export function set_ui_vsync_wait_visible(visible: boolean): void;
/**
 * Pauses and displays a frame from the recording buffer in the on-screen profiler ui
The frame to show can either be an absolute frame or a relative frame to the current frame.
 * @param frame_index a table where you specify one of the following parameters:

`distance` The offset from the currently displayed frame (this is truncated between zero and the number of recorded frames)
`frame` The frame index in the recording buffer (1 is first recorded frame)

 * @example ```lua
-- Go back one frame
profiler.view_recorded_frame({distance = -1})
```
 */
export function view_recorded_frame(frame_index: { distance?: number; frame?: number }): void;
}

declare namespace recorder {
export namespace EVENT {
/**
 * Recording failed; result.error contains the reason.
 */
export const EVENT_ERROR: unknown;
/**
 * Recording has started.
 */
export const EVENT_STARTED: unknown;
/**
 * Recording has stopped and the MP4 is ready to read.
 */
export const EVENT_STOPPED: unknown;
}export namespace options {
/**
 * Record application audio; defaults to false.
 */
export let audio_: boolean;
/**
 * Capture rate from 1 to 60; defaults to 30.
 */
export let fps_: number;
/**
 * Writable MP4 output path, for example from sys.get_save_file. Uses the host path encoding (Windows ANSI code page; UTF-8 elsewhere). The parent directory must exist.
 */
export let path: string;
}export namespace result {
/**
 * Whether application audio is included.
 */
export let audio: boolean;
/**
 * Failure reason, present for recorder.EVENT_ERROR.
 */
export let error_: string;
/**
 * Capture rate.
 */
export let fps: number;
/**
 * Recorded video height in pixels.
 */
export let height: number;
/**
 * Output file path, preserving the path supplied to recorder.start.
 */
export let path: string;
/**
 * Recorded video width in pixels.
 */
export let width: number;
}/**
 * Starts an asynchronous recording of the game window at its native pixel size.
The caller owns the output file, which remains on disk after engine shutdown.
An existing file at the specified path may be overwritten.
A successful return only means the request was accepted. The callback receives
recorder.EVENT_STARTED when capture starts, followed by
recorder.EVENT_STOPPED or recorder.EVENT_ERROR. Startup failure produces
only EVENT_ERROR. Callbacks run during engine update, never inside start/stop.
Window resizing stops and finalizes the recording. Deleting the calling script
discards its callback but does not stop recording. Engine shutdown finalizes
recording without invoking callbacks.
 * @param options recording options
 * @param callback recording event callback
 * @returns true if accepted, otherwise nil & reason the request was rejected
 * @example ```lua
local ok, err = recorder.start({
    path = sys.get_save_file("my_game", "capture.mp4"),
    fps = 30,
    audio = false,
}, function(self, event, result)
    if event == recorder.EVENT_STOPPED then
        print("Saved:", result.path)
    elseif event == recorder.EVENT_ERROR then
        print(result.error)
    end
end)
if not ok then print(err) end
```
 */
export function start(options: any, callback: any): LuaMultiReturn<[boolean | undefined, string | undefined]>;
/**
 * Requests finalization of the current recording, including one started through
HTTP. Wait for recorder.EVENT_STARTED before calling stop for a Lua recording.
The original start callback receives recorder.EVENT_STOPPED only after the
MP4 is finalized and ready to read, or recorder.EVENT_ERROR on failure.
Returns an error if no recording is active or an operation is pending.
 * @returns true if accepted, otherwise nil & reason the request was rejected
 */
export function stop(): LuaMultiReturn<[boolean | undefined, string | undefined]>;
}

declare namespace render {
export namespace CONTEXT_EVENT {
/**
 * rendering context was lost; rendering pauses and graphics resources become invalid
 */
export const CONTEXT_EVENT_CONTEXT_LOST: unknown;
/**
 * rendering context was restored; rendering remains paused while resources can be reloaded
 */
export const CONTEXT_EVENT_CONTEXT_RESTORED: unknown;
}export namespace FRUSTUM_PLANES {
/**
 * All six frustum planes.
 */
export const FRUSTUM_PLANES_ALL: unknown;
/**
 * Left, right, top, and bottom frustum planes.
 */
export const FRUSTUM_PLANES_SIDES: unknown;
}/**
 * 
 * @param value
 */
export const RENDER_TARGET_DEFAULT: number;
export namespace RENDER_TARGET_FLAG {
/**
 * Create a texture-backed depth or stencil attachment.
 */
export const TEXTURE_BIT: unknown;
}export namespace SORT {
/**
 * Depth sort far-to-near (default; good for transparent passes).
 */
export const SORT_BACK_TO_FRONT: unknown;
/**
 * Depth sort near-to-far (good for opaque passes to reduce overdraw).
 */
export const SORT_FRONT_TO_BACK: unknown;
/**
 * No per-call sorting; draw entries in insertion order.
 */
export const SORT_NONE: unknown;
}export namespace camera_options {
/**
 * Use the camera view-projection matrix for frustum culling. The default is false.
 */
export let use_frustum_: boolean;
}/**
 * Clear buffers in the currently enabled render target with specified value. If the render target has been created with multiple
color attachments, all buffers will be cleared with the same value.
 * @param buffers table with keys specifying which buffers to clear and values set to clear values. Available keys are:

`graphics.BUFFER_TYPE_COLOR0_BIT`
`graphics.BUFFER_TYPE_DEPTH_BIT`
`graphics.BUFFER_TYPE_STENCIL_BIT`

 * @example Clear the color buffer and the depth buffer.
```lua
render.clear({[graphics.BUFFER_TYPE_COLOR0_BIT] = vmath.vector4(0, 0, 0, 0), [graphics.BUFFER_TYPE_DEPTH_BIT] = 1})
```
 */
export function clear(buffers: { 
							[key: number]: vmath.vector4 | number
						}): void;
/**
 * Constant buffers are used to set shader program variables and are optionally passed to the `render.draw()` function.
The buffer's constant elements can be indexed like an ordinary Lua table, but you can't iterate over them with pairs() or ipairs().
 * @example Set a "tint" constant in a constant buffer in the render script:
```lua
local constants = render.constant_buffer()
constants.tint = vmath.vector4(1, 1, 1, 1)
```

Then use the constant buffer when drawing a predicate:
```lua
render.draw(self.my_pred, {constants = constants})
```

The constant buffer also supports array values by specifying constants in a table:
```lua
local constants = render.constant_buffer()
constants.light_colors    = {}
constants.light_colors[1] = vmath.vector4(1, 0, 0, 1)
constants.light_colors[2] = vmath.vector4(0, 1, 0, 1)
constants.light_colors[3] = vmath.vector4(0, 0, 1, 1)
```

You can also create the table by passing the vectors directly when creating the table:
```lua
local constants = render.constant_buffer()
constants.light_colors    = {
     vmath.vector4(1, 0, 0, 1)
     vmath.vector4(0, 1, 0, 1)
     vmath.vector4(0, 0, 1, 1)
}

-- Add more constant to the array
constants.light_colors[4] = vmath.vector4(1, 1, 1, 1)
```
 */
export function constant_buffer(): constant_buffer;
export namespace debug_draw_options {
/**
 * Frustum matrix used for culling renderable items.
 */
export let frustum_: vmath.matrix4;
/**
 * Frustum planes used for culling. The default is render.FRUSTUM_PLANES_SIDES.
 */
export let frustum_planes_: unknown;
}/**
 * Deletes a render target created by a render script.
You cannot delete a render target resource.
 * @param render_target render target to delete
 * @example How to delete a render target:
```lua
 render.delete_render_target(self.my_render_target)
```
 */
export function delete_render_target(render_target: render_target): void;
/**
 * If a material is currently enabled, disable it.
The name of the material must be specified in the ".render" resource set
in the "game.project" setting.
 * @example Enable material named "glow", then draw my_pred with it.
```lua
render.enable_material("glow")
render.draw(self.my_pred)
render.disable_material()
```
 */
export function disable_material(): void;
/**
 * Disables a render state.
 * @param state state to disable

`graphics.STATE_DEPTH_TEST`
`graphics.STATE_STENCIL_TEST`
`graphics.STATE_BLEND`
`graphics.STATE_ALPHA_TEST` (🤖 not available on iOS and Android)
`graphics.STATE_CULL_FACE`
`graphics.STATE_POLYGON_OFFSET_FILL`

 * @example Disable face culling when drawing the tile predicate:
```lua
render.disable_state(graphics.STATE_CULL_FACE)
render.draw(self.tile_pred)
```
 */
export function disable_state(state: any): void;
/**
 * Disables a texture that has previourly been enabled.
 * @param binding texture binding, either by texture unit, string or hash that should be disabled
 * @example ```lua
function update(self, dt)
    render.enable_texture(0, self.my_render_target, graphics.BUFFER_TYPE_COLOR0_BIT)
    -- draw a predicate with the render target available as texture 0 in the predicate
    -- material shader.
    render.draw(self.my_pred)
    -- done, disable the texture
    render.disable_texture(0)
end
```
 */
export function disable_texture(binding: number | string | hash): void;
/**
 * Dispatches the currently enabled compute program. The dispatch call takes three arguments x,y,z which constitutes
the 'global working group' of the compute dispatch. Together with the 'local working group' specified in the compute shader
as a layout qualifier, these two sets of parameters forms the number of invocations the compute shader will execute.
An optional constant buffer can be provided to override the default constants. If no constants buffer is provided, a default
system constants buffer is used containing constants as defined in the compute program.
 * @param x global work group size X
 * @param y global work group size Y
 * @param z global work group size Z
 * @param options optional compute-dispatch options
 * @example ```lua
function init(self)
    local color_params = { format = graphics.TEXTURE_FORMAT_RGBA,
                           width = render.get_window_width(),
                           height = render.get_window_height()}
    self.scene_rt = render.render_target({[graphics.BUFFER_TYPE_COLOR0_BIT] = color_params})
end

function update(self, dt)
    render.set_compute("bloom")
    render.enable_texture(0, self.backing_texture)
    render.enable_texture(1, self.scene_rt)
    render.dispatch_compute(128, 128, 1)
    render.set_compute()
end
```

Dispatch a compute program with a constant buffer:
```lua
local constants = render.constant_buffer()
constants.tint = vmath.vector4(1, 1, 1, 1)
render.dispatch_compute(32, 32, 32, {constants = constants})
```
 */
export function dispatch_compute(x: number, y: number, z: number, options?: { constants: constant_buffer }): void;
export namespace dispatch_options {
/**
 * Constants used by the compute program. The values are copied when `render.dispatch_compute()` is called.
 */
export let constants_: LuaUserdata;
}/**
 * Draws all objects that match a specified predicate. An optional constant buffer can be
provided to override the default constants. If no constants buffer is provided, a default
system constants buffer is used containing constants as defined in materials and set through
go.set (or particlefx.set_constant) on visual components.
 * @param predicate predicate to draw for
 * @param options optional draw options
 * @example ```lua
function init(self)
    -- define a predicate matching anything with material tag "my_tag"
    self.my_pred = render.predicate({hash("my_tag")})
end

function update(self, dt)
    -- draw everything in the my_pred predicate
    render.draw(self.my_pred)
end
```

Draw predicate with constants:
```lua
local constants = render.constant_buffer()
constants.tint = vmath.vector4(1, 1, 1, 1)
render.draw(self.my_pred, {constants = constants})
```

Draw with predicate and frustum culling (without near+far planes):
```lua
local frustum = self.proj * self.view
render.draw(self.my_pred, {frustum = frustum})
```

Draw with predicate and frustum culling (with near+far planes):
```lua
local frustum = self.proj * self.view
render.draw(self.my_pred, {frustum = frustum, frustum_planes = render.FRUSTUM_PLANES_ALL})
```
 */
export function draw(predicate: any, options?: { frustum?: vmath.matrix4; frustum_planes?: number; constants?: constant_buffer }): void;
/**
 * Draws all 3d debug graphics such as lines drawn with "draw_line" messages and physics visualization.
 * @param options optional debug-draw options
 * @example ```lua
function update(self, dt)
    -- draw debug visualization
    render.draw_debug3d()
end
```
 */
export function draw_debug3d(options?: { frustum?: vmath.matrix4; frustum_planes?: number }): void;
export namespace draw_options {
/**
 * Constants used while rendering. The values are copied when `render.draw()` is called.
 */
export let constants_: LuaUserdata;
/**
 * Frustum matrix used for culling renderable items.
 */
export let frustum_: vmath.matrix4;
/**
 * Frustum planes used for culling. The default is render.FRUSTUM_PLANES_SIDES.
 */
export let frustum_planes_: unknown;
/**
 * World-entry sort order. The default is the renderer's preferred back-to-front order.
 */
export let sort_order_: unknown;
}/**
 * If another material was already enabled, it will be automatically disabled
and the specified material is used instead.
The name of the material must be specified in the ".render" resource set
in the "game.project" setting.
 * @param material_id material id to enable
 * @example Enable material named "glow", then draw my_pred with it.
```lua
render.enable_material("glow")
render.draw(self.my_pred)
render.disable_material()
```
 */
export function enable_material(material_id: string | hash): void;
/**
 * Enables a particular render state. The state will be enabled until disabled.
 * @param state state to enable

`graphics.STATE_DEPTH_TEST`
`graphics.STATE_STENCIL_TEST`
`graphics.STATE_BLEND`
`graphics.STATE_ALPHA_TEST` (🤖 not available on iOS and Android)
`graphics.STATE_CULL_FACE`
`graphics.STATE_POLYGON_OFFSET_FILL`

 * @example Enable stencil test when drawing the gui predicate, then disable it:
```lua
render.enable_state(graphics.STATE_STENCIL_TEST)
render.draw(self.gui_pred)
render.disable_state(graphics.STATE_STENCIL_TEST)
```
 */
export function enable_state(state: any): void;
/**
 * Sets the specified texture handle for a render target attachment or a regular texture
that should be used for rendering. The texture can be bound to either a texture unit
or to a sampler name by a hash or a string.
A texture can be bound to multiple units and sampler names at the same time,
the actual binding will be applied to the shaders when a shader program is bound.
When mixing binding using both units and sampler names, you might end up in situations
where two different textures will be applied to the same bind location in the shader.
In this case, the texture set to the named sampler will take precedence over the unit.
Note that you can bind multiple sampler names to the same texture, in case you want to reuse
the same texture for differnt use-cases. It is however recommended that you use the same name
everywhere for the textures that should be shared across different materials.
 * @param binding texture binding, either by texture unit, string or hash for the sampler name that the texture should be bound to
 * @param handle_or_name render target or texture handle that should be bound, or a named resource in the "Render Resource" table in the currently assigned .render file
 * @param buffer_type optional render-target attachment. Defaults to `graphics.BUFFER_TYPE_COLOR0_BIT`. Depth and stencil attachments must have been created as textures; color attachments beyond the first require a render target with multiple color attachments (up to four are supported).
 * @example ```lua
function update(self, dt)
    -- enable target so all drawing is done to it
    render.set_render_target(self.my_render_target)

    -- draw a predicate to the render target
    render.draw(self.my_pred)

    -- disable target
    render.set_render_target(render.RENDER_TARGET_DEFAULT)

    render.enable_texture(0, self.my_render_target, graphics.BUFFER_TYPE_COLOR0_BIT)
    -- draw a predicate with the render target available as texture 0 in the predicate
    -- material shader.
    render.draw(self.my_pred)
end
```

```lua
function update(self, dt)
    -- enable render target by resource id
    render.set_render_target('my_rt_resource')
    render.draw(self.my_pred)
    render.set_render_target(render.RENDER_TARGET_DEFAULT)

    render.enable_texture(0, 'my_rt_resource', graphics.BUFFER_TYPE_COLOR0_BIT)
    -- draw a predicate with the render target available as texture 0 in the predicate
    -- material shader.
    render.draw(self.my_pred)
end
```

```lua
function update(self, dt)
    -- bind a texture to the texture unit 0
    render.enable_texture(0, self.my_texture_handle)
    -- bind the same texture to a named sampler
    render.enable_texture("my_texture_sampler", self.my_texture_handle)
end
```
 */
export function enable_texture(binding: number | string | hash, handle_or_name: number | string | hash, buffer_type?: any): void;
/**
 * Returns the logical window height that is set in the "game.project" settings.
Note that the actual window pixel size can change, either by device constraints
or user input.
 * @returns specified window height
 * @example Get the height of the window
```lua
local h = render.get_height()
```
 */
export function get_height(): number;
/**
 * Returns the specified buffer height from a render target.
 * @param render_target render target from which to retrieve the buffer height
 * @param buffer_type which type of buffer to retrieve the height from

`graphics.BUFFER_TYPE_COLOR0_BIT`
`graphics.BUFFER_TYPE_DEPTH_BIT`
`graphics.BUFFER_TYPE_STENCIL_BIT`

 * @returns the height of the render target buffer texture
 * @example ```lua
-- get the height of the render target color buffer
local h = render.get_render_target_height(self.target_right, graphics.BUFFER_TYPE_COLOR0_BIT)
-- get the height of a render target resource
local w = render.get_render_target_height('my_rt_resource', graphics.BUFFER_TYPE_COLOR0_BIT)
```
 */
export function get_render_target_height(render_target: render_target, buffer_type: any): number;
/**
 * Returns the specified buffer width from a render target.
 * @param render_target render target from which to retrieve the buffer width
 * @param buffer_type which type of buffer to retrieve the width from

`graphics.BUFFER_TYPE_COLOR0_BIT`
`graphics.BUFFER_TYPE_COLOR[x]_BIT` (x: [0..3], if supported!)
`graphics.BUFFER_TYPE_DEPTH_BIT`
`graphics.BUFFER_TYPE_STENCIL_BIT`

 * @returns the width of the render target buffer texture
 * @example ```lua
-- get the width of the render target color buffer
local w = render.get_render_target_width(self.target_right, graphics.BUFFER_TYPE_COLOR0_BIT)
-- get the width of a render target resource
local w = render.get_render_target_width('my_rt_resource', graphics.BUFFER_TYPE_COLOR0_BIT)
```
 */
export function get_render_target_width(render_target: render_target, buffer_type: any): number;
/**
 * Returns the logical window width that is set in the "game.project" settings.
Note that the actual window pixel size can change, either by device constraints
or user input.
 * @returns specified window width
 * @example Get the width of the window.
```lua
local w = render.get_width()
```
 */
export function get_width(): number;
/**
 * Returns the actual physical window height.
Note that this value might differ from the logical height that is set in the
"game.project" settings.
 * @returns actual window height
 * @example Get the actual height of the window
```lua
local h = render.get_window_height()
```
 */
export function get_window_height(): number;
/**
 * Returns the actual physical window width.
Note that this value might differ from the logical width that is set in the
"game.project" settings.
 * @returns actual window width
 * @example Get the actual width of the window
```lua
local w = render.get_window_width()
```
 */
export function get_window_width(): number;
/**
 * This function returns a new render predicate for objects with materials matching
the provided material tags. The provided tags are combined into a bit mask
for the predicate. If multiple tags are provided, the predicate matches materials
with all tags ANDed together.
The current limit to the number of tags that can be defined is `64`.
 * @param tags table of tags that the predicate should match. The tags can be of either hash or string type
 * @returns new predicate
 * @example Create a new render predicate containing all visual objects that
have a material with material tags "opaque" AND "smoke".
```lua
local p = render.predicate({hash("opaque"), hash("smoke")})
```
 */
export function predicate(tags: Array<hash | string> | LuaSet<hash | string>): unknown;
/**
 * Creates a new render target according to the supplied
specification table.
The render target can be created to support multiple color attachments. Each attachment can have different format settings and texture filters,
but attachments must be added in sequence, meaning you cannot create a render target at slot 0 and 3.
Instead it has to be created with all four buffer types ranging from [0..3] (as denoted by graphics.BUFFER_TYPE_COLORX_BIT where 'X' is the attachment you want to create).
It is not guaranteed that the device running the script can support creating render targets with multiple color attachments. To check if the device can support multiple attachments,
you can check if the `render` table contains any of the `BUFFER_TYPE_COLOR1_BIT`, `BUFFER_TYPE_COLOR2_BIT` or `BUFFER_TYPE_COLOR3_BIT` constants:
`function init(self)
    if graphics.BUFFER_TYPE_COLOR1_BIT == nil then
        -- this devices does not support multiple color attachments
    end
end
`
 * @param parameters render-target parameters
 * @example How to create a new render target and draw to it:
```lua
function init(self)
    -- render target buffer parameters
    local color_params = { format = graphics.TEXTURE_FORMAT_RGBA,
                           width = render.get_window_width(),
                           height = render.get_window_height(),
                           min_filter = graphics.TEXTURE_FILTER_LINEAR,
                           mag_filter = graphics.TEXTURE_FILTER_LINEAR,
                           u_wrap = graphics.TEXTURE_WRAP_CLAMP_TO_EDGE,
                           v_wrap = graphics.TEXTURE_WRAP_CLAMP_TO_EDGE }
    local depth_params = { format = graphics.TEXTURE_FORMAT_DEPTH,
                           width = render.get_window_width(),
                           height = render.get_window_height(),
                           u_wrap = graphics.TEXTURE_WRAP_CLAMP_TO_EDGE,
                           v_wrap = graphics.TEXTURE_WRAP_CLAMP_TO_EDGE }
    self.my_render_target = render.render_target({sample_count = 4, [graphics.BUFFER_TYPE_COLOR0_BIT] = color_params, [graphics.BUFFER_TYPE_DEPTH_BIT] = depth_params })
end

function update(self, dt)
    -- enable target so all drawing is done to it
    render.set_render_target(self.my_render_target)

    -- draw a predicate to the render target
    render.draw(self.my_pred)
end
```

How to create a render target with multiple outputs:
```lua
function init(self)
    -- render target buffer parameters
    local color_params_rgba = { format = graphics.TEXTURE_FORMAT_RGBA,
                                width = render.get_window_width(),
                                height = render.get_window_height(),
                                min_filter = graphics.TEXTURE_FILTER_LINEAR,
                                mag_filter = graphics.TEXTURE_FILTER_LINEAR,
                                u_wrap = graphics.TEXTURE_WRAP_CLAMP_TO_EDGE,
                                v_wrap = graphics.TEXTURE_WRAP_CLAMP_TO_EDGE }
    local color_params_float = { format = graphics.TEXTURE_FORMAT_RG32F,
                           width = render.get_window_width(),
                           height = render.get_window_height(),
                           min_filter = graphics.TEXTURE_FILTER_LINEAR,
                           mag_filter = graphics.TEXTURE_FILTER_LINEAR,
                           u_wrap = graphics.TEXTURE_WRAP_CLAMP_TO_EDGE,
                           v_wrap = graphics.TEXTURE_WRAP_CLAMP_TO_EDGE }


    -- Create a render target with three color attachments
    -- Note: No depth buffer is attached here
    self.my_render_target = render.render_target({
           [graphics.BUFFER_TYPE_COLOR0_BIT] = color_params_rgba,
           [graphics.BUFFER_TYPE_COLOR1_BIT] = color_params_rgba,
           [graphics.BUFFER_TYPE_COLOR2_BIT] = color_params_float, })
end

function update(self, dt)
    -- set target so all drawing is done to it
    render.set_render_target(self.my_render_target)

    -- draw a predicate to the render target
    render.draw(self.my_pred)
end
```
 */
export function render_target(parameters: { [key: number]: {
							format: number,
							width: number,
							height: number,
							min_filter?: number,
							mag_filter?: number,
							u_wrap?: number,
							v_wrap?: number,
							flags?: number,
						} }): render_target;
export namespace render_target_buffer_params {
/**
 * Attachment creation flags, applicable only to depth and stencil buffers.
 */
export let flags_: unknown;
/**
 * Attachment texture format.
 */
export let format: unknown;
/**
 * Attachment height.
 */
export let height: number;
/**
 * Magnification filter.
 */
export let mag_filter_: unknown;
/**
 * Minification filter.
 */
export let min_filter_: unknown;
/**
 * Horizontal wrap mode.
 */
export let u_wrap_: unknown;
/**
 * Vertical wrap mode.
 */
export let v_wrap_: unknown;
/**
 * Depth wrap mode.
 */
export let w_wrap_: unknown;
/**
 * Attachment width.
 */
export let width: number;
}/**
 * Sets the blend equation with separate equations for the color and alpha channels.
 * @param equation_color color blend equation
 * @param equation_alpha alpha blend equation
 * @example Set add for color and reverse subtract for alpha:
```lua
render.set_blend_equation_separate(graphics.BLEND_EQUATION_ADD,
                                   graphics.BLEND_EQUATION_REVERSE_SUBTRACT)
```
 */
export function set_blend_equation_separate(equation_color: any, equation_alpha: any): void;
/**
 * Specifies the arithmetic used when computing pixel values that are written to the frame
buffer. In RGBA mode, pixels can be drawn using a function that blends the source RGBA
pixel values with the destination pixel values already in the frame buffer.
Blending is initially disabled.
`source_factor` specifies which method is used to scale the source color components.
`destination_factor` specifies which method is used to scale the destination color
components.
Source color components are referred to as (Rs,Gs,Bs,As).
Destination color components are referred to as (Rd,Gd,Bd,Ad).
The color specified by setting the blendcolor is referred to as (Rc,Gc,Bc,Ac).
The source scale factor is referred to as (sR,sG,sB,sA).
The destination scale factor is referred to as (dR,dG,dB,dA).
The color values have integer values between 0 and (kR,kG,kB,kA), where kc = 2mc - 1 and mc is the number of bitplanes for that color. I.e for 8 bit color depth, color values are between `0` and `255`.
The blended RGBA values of a pixel comes from the following equations:

Rd = min(kR, Rs * sR + Rd * dR)
Gd = min(kG, Gs * sG + Gd * dG)
Bd = min(kB, Bs * sB + Bd * dB)
Ad = min(kA, As * sA + Ad * dA)

Blend function `(graphics.BLEND_FACTOR_SRC_ALPHA, graphics.BLEND_FACTOR_ONE_MINUS_SRC_ALPHA)` is useful for
drawing with transparency when the drawn objects are sorted from farthest to nearest.
It is also useful for drawing antialiased points and lines in arbitrary order.
 * @param source_factor source factor
 * @param destination_factor destination factor
 * @example Set the blend func to the most common one:
```lua
render.set_blend_func(graphics.BLEND_FACTOR_SRC_ALPHA, graphics.BLEND_FACTOR_ONE_MINUS_SRC_ALPHA)
```
 */
export function set_blend_func(source_factor: any, destination_factor: any): void;
/**
 * Sets the blend function with separate blend factors for the color and alpha channels.
 * @param source_factor_color source color blend factor
 * @param destination_factor_color destination color blend factor
 * @param source_factor_alpha source alpha blend factor
 * @param destination_factor_alpha destination alpha blend factor
 * @example Set standard alpha blending with separate alpha:
```lua
render.set_blend_func_separate(graphics.BLEND_FACTOR_SRC_ALPHA,
                               graphics.BLEND_FACTOR_ONE_MINUS_SRC_ALPHA,
                               graphics.BLEND_FACTOR_ONE,
                               graphics.BLEND_FACTOR_ONE_MINUS_SRC_ALPHA)
```
 */
export function set_blend_func_separate(source_factor_color: number, destination_factor_color: number, source_factor_alpha: number, destination_factor_alpha: number): void;
/**
 * Sets the current render camera to be used for rendering. If a render camera
has been set by the render script, the renderer will be using its projection and view matrix
during rendering. If a projection and/or view matrix has been set by the render script,
they will not be used until the current render camera has been reset by calling `render.set_camera()`.
If the 'use_frustum' flag in the options table has been set to true, the renderer will automatically use the
camera frustum for frustum culling regardless of what frustum is being passed into the render.draw() function.
Note that the frustum plane option in render.draw can still be used together with the camera.
 * @param camera camera id to use, or nil to reset
 * @param options optional camera options
 * @example Set the current camera to be used for rendering
```lua
render.set_camera("main:/my_go#camera")
render.draw(self.my_pred)
render.set_camera(nil)
```

Use the camera frustum for frustum culling together with a specific frustum plane option for the draw command
```lua
-- The camera frustum will take precedence over the frustum plane option in render.draw
render.set_camera("main:/my_go#camera", { use_frustum = true })
-- However, we can still customize the frustum planes regardless of the camera option!
render.draw(self.my_pred, { frustum_planes = render.FRUSTUM_PLANES_ALL })
render.set_camera()
```
 */
export function set_camera(camera: url | number | undefined, options?: { use_frustum: boolean }): void;
/**
 * Specifies whether the individual color components in the frame buffer is enabled for writing (`true`) or disabled (`false`). For example, if `blue` is `false`, nothing is written to the blue component of any pixel in any of the color buffers, regardless of the drawing operation attempted. Note that writing are either enabled or disabled for entire color components, not the individual bits of a component.
The component masks are all initially `true`.
 * @param red red mask
 * @param green green mask
 * @param blue blue mask
 * @param alpha alpha mask
 * @example ```lua
-- alpha cannot be written to frame buffer
render.set_color_mask(true, true, true, false)
```
 */
export function set_color_mask(red: boolean, green: boolean, blue: boolean, alpha: boolean): void;
/**
 * The name of the compute program must be specified in the ".render" resource set
in the "game.project" setting. If nil (or no arguments) are passed to this function,
the current compute program will instead be disabled.
 * @param compute compute id to use, or nil to disable
 * @example Enable compute program named "fractals", then dispatch it.
```lua
render.set_compute("fractals")
render.enable_texture(0, self.backing_texture)
render.dispatch_compute(128, 128, 1)
render.set_compute()
```
 */
export function set_compute(compute: string | hash | undefined): void;
/**
 * Specifies whether front- or back-facing polygons can be culled
when polygon culling is enabled. Polygon culling is initially disabled.
If mode is `graphics.FACE_TYPE_FRONT_AND_BACK`, no polygons are drawn, but other
primitives such as points and lines are drawn. The initial value for
`face_type` is `graphics.FACE_TYPE_BACK`.
 * @param face_type face type
 * @example How to enable polygon culling and set front face culling:
```lua
render.enable_state(graphics.STATE_CULL_FACE)
render.set_cull_face(graphics.FACE_TYPE_FRONT)
```
 */
export function set_cull_face(face_type: any): void;
/**
 * Specifies the function that should be used to compare each incoming pixel
depth value with the value present in the depth buffer.
The comparison is performed only if depth testing is enabled and specifies
the conditions under which a pixel will be drawn.
The depth function is initially set to `graphics.COMPARE_FUNC_LESS`.
 * @param func depth test function, see the description for available values
 * @example Enable depth test and set the depth test function to "not equal".
```lua
render.enable_state(graphics.STATE_DEPTH_TEST)
render.set_depth_func(graphics.COMPARE_FUNC_NOTEQUAL)
```
 */
export function set_depth_func(func: any): void;
/**
 * Specifies whether the depth buffer is enabled for writing. The supplied mask governs
if depth buffer writing is enabled (`true`) or disabled (`false`).
The mask is initially `true`.
 * @param depth depth mask
 * @example How to turn off writing to the depth buffer:
```lua
render.set_depth_mask(false)
```
 */
export function set_depth_mask(depth: boolean): void;
/**
 * Set or remove the rendering-context event listener.
 * @param callback A callback that receives all render related events.
Pass `nil` if want to remove listener.
 * @example Set listener and handle render context events.
```lua
--- custom.render_script
function init(self)
   render.set_listener(function(self, event_type)
       if event_type == render.CONTEXT_EVENT_CONTEXT_LOST then
           --- Some stuff when rendering context is lost
       elseif event_type == render.CONTEXT_EVENT_CONTEXT_RESTORED then
           --- Start reload resources, reload game, etc.
       end
   end)
end
```
 */
export function set_listener(callback: any | undefined): void;
/**
 * Sets the scale and units used to calculate depth values.
If `graphics.STATE_POLYGON_OFFSET_FILL` is enabled, each fragment's depth value
is offset from its interpolated value (depending on the depth value of the
appropriate vertices). Polygon offset can be used when drawing decals, rendering
hidden-line images etc.
`factor` specifies a scale factor that is used to create a variable depth
offset for each polygon. The initial value is `0`.
`units` is multiplied by an implementation-specific value to create a
constant depth offset. The initial value is `0`.
The value of the offset is computed as `factor` × `DZ` + `r` × `units`
`DZ` is a measurement of the depth slope of the polygon which is the change in z (depth)
values divided by the change in either x or y coordinates, as you traverse a polygon.
The depth values are in window coordinates, clamped to the range [0, 1].
`r` is the smallest value that is guaranteed to produce a resolvable difference.
It's value is an implementation-specific constant.
The offset is added before the depth test is performed and before the
value is written into the depth buffer.
 * @param factor polygon offset factor
 * @param units polygon offset units
 * @example ```lua
render.enable_state(graphics.STATE_POLYGON_OFFSET_FILL)
render.set_polygon_offset(1.0, 1.0)
```
 */
export function set_polygon_offset(factor: number, units: number): void;
/**
 * Sets the projection matrix to use when rendering.
 * @param matrix projection matrix
 * @example How to set the projection to orthographic with world origo at lower left,
width and height as set in project settings and depth (z) between -1 and 1:
```lua
render.set_projection(vmath.matrix4_orthographic(0, render.get_width(), 0, render.get_height(), -1, 1))
```
 */
export function set_projection(matrix: vmath.matrix4): void;
/**
 * Sets a render target. Subsequent draw operations will be to the
render target until it is replaced by a subsequent call to set_render_target.
This function supports render targets created by a render script, or a render target resource.
 * @param render_target render target to set. Omit it, pass `nil`, or use render.RENDER_TARGET_DEFAULT to set the default render target
 * @param options optional render-target activation options

`face`
number Cubemap face selected for rendering. This option is valid only for cubemap render targets and defaults to `graphics.CUBEMAP_FACE_POSITIVE_X`.


`graphics.CUBEMAP_FACE_POSITIVE_X`
`graphics.CUBEMAP_FACE_NEGATIVE_X`
`graphics.CUBEMAP_FACE_POSITIVE_Y`
`graphics.CUBEMAP_FACE_NEGATIVE_Y`
`graphics.CUBEMAP_FACE_POSITIVE_Z`
`graphics.CUBEMAP_FACE_NEGATIVE_Z`

 * @example How to set a render target and draw to it and then switch back to the default render target
The render target defines the depth/stencil buffers as transient, when set_render_target is called the next time the buffers may be invalidated and allow for optimisations depending on driver support
```lua
function update(self, dt)
    -- set render target so all drawing is done to it
    render.set_render_target(self.my_render_target, { transient = { graphics.BUFFER_TYPE_DEPTH_BIT, graphics.BUFFER_TYPE_STENCIL_BIT } } )

    -- draw a predicate to the render target
    render.draw(self.my_pred)

    -- set default render target. This also invalidates the depth and stencil buffers of the current target (self.my_render_target)
    --  which can be an optimisation on some hardware
    render.set_render_target(render.RENDER_TARGET_DEFAULT)

end
```

```lua
function update(self, dt)
    -- set render target by a render target resource identifier
    render.set_render_target('my_rt_resource')

    -- draw a predicate to the render target
    render.draw(self.my_pred)

    -- reset the render target to the default backbuffer
    render.set_render_target(render.RENDER_TARGET_DEFAULT)

end
```
 */
export function set_render_target(render_target?: render_target, options?: { transient: number[] | LuaSet<number> }): void;
export namespace set_render_target_options {
/**
 * Cubemap face selected for rendering. Valid only for cubemap render targets.
 */
export let face_: unknown;
/**
 * Buffers whose contents become undefined after the target is deactivated. Missing buffers are ignored; combined depth-stencil buffers remain non-transient unless both are selected.
 */
export let transient_: unknown;
}/**
 * Sets the render target size for a render target created from
either a render script, or from a render target resource.
Cubemap render targets require equal width and height.
 * @param render_target render target to set size for
 * @param width new render target width
 * @param height new render target height
 * @example Resize render targets to the current window size:
```lua
render.set_render_target_size(self.my_render_target, render.get_window_width(), render.get_window_height())
render.set_render_target_size('my_rt_resource', render.get_window_width(), render.get_window_height())
```
 */
export function set_render_target_size(render_target: render_target, width: number, height: number): void;
/**
 * Stenciling is similar to depth-buffering as it enables and disables drawing on a
per-pixel basis. First, GL drawing primitives are drawn into the stencil planes.
Second, geometry and images are rendered but using the stencil planes to mask out
where to draw.
The stencil test discards a pixel based on the outcome of a comparison between the
reference value `ref` and the corresponding value in the stencil buffer.
`func` specifies the comparison function.
The initial value is `graphics.COMPARE_FUNC_ALWAYS`.
`ref` specifies the reference value for the stencil test. The value is clamped to
the range [0, 2n-1], where n is the number of bitplanes in the stencil buffer.
The initial value is `0`.
`mask` is ANDed with both the reference value and the stored stencil value when the test
is done. The initial value is all `1`'s.
 * @param func stencil test function, see the description for available values
 * @param ref reference value for the stencil test
 * @param mask mask that is ANDed with both the reference value and the stored stencil value when the test is done
 * @example ```lua
-- let only 0's pass the stencil test
render.set_stencil_func(graphics.COMPARE_FUNC_EQUAL, 0, 1)
```
 */
export function set_stencil_func(func: any, ref: number, mask: number): void;
/**
 * The stencil mask controls the writing of individual bits in the stencil buffer.
The least significant `n` bits of the parameter `mask`, where `n` is the number of
bits in the stencil buffer, specify the mask.
Where a `1` bit appears in the mask, the corresponding
bit in the stencil buffer can be written. Where a `0` bit appears in the mask,
the corresponding bit in the stencil buffer is never written.
The mask is initially all `1`'s.
 * @param mask stencil mask
 * @example ```lua
-- set the stencil mask to all 1:s
render.set_stencil_mask(0xff)
```
 */
export function set_stencil_mask(mask: number): void;
/**
 * The stencil test discards a pixel based on the outcome of a comparison between the
reference value `ref` and the corresponding value in the stencil buffer.
To control the test, call render.set_stencil_func.
This function takes three arguments that control what happens to the stored stencil
value while stenciling is enabled. If the stencil test fails, no change is made to the
pixel's color or depth buffers, and `sfail` specifies what happens to the stencil buffer
contents.
`dppass` and `dpfail` specify the stencil buffer actions depending on whether subsequent
depth buffer tests succeed (dppass) or fail (dpfail).
The initial value for all operators is `graphics.STENCIL_OP_KEEP`.
 * @param sfail action to take when the stencil test fails
 * @param dpfail the stencil action when the stencil test passes
 * @param dppass the stencil action when both the stencil test and the depth test pass, or when the stencil test passes and either there is no depth buffer or depth testing is not enabled
 * @example Set the stencil function to never pass and operator to always draw 1's
on test fail.
```lua
render.set_stencil_func(graphics.COMPARE_FUNC_NEVER, 1, 0xFF)
-- always draw 1's on test fail
render.set_stencil_op(graphics.STENCIL_OP_REPLACE, graphics.STENCIL_OP_KEEP, graphics.STENCIL_OP_KEEP)
```
 */
export function set_stencil_op(sfail: any, dpfail: any, dppass: any): void;
/**
 * Sets the view matrix to use when rendering.
 * @param matrix view matrix to set
 * @example How to set the view and projection matrices according to
the values supplied by a camera.
```lua
function init(self)
  self.view = vmath.matrix4()
  self.projection = vmath.matrix4()
end

function update(self, dt)
  -- set the view to the stored view value
  render.set_view(self.view)
  -- now we can draw with this view
end

function on_message(self, message_id, message)
  if message_id == hash("set_view_projection") then
     -- camera view and projection arrives here.
     self.view = message.view
     self.projection = message.projection
  end
end
```
 */
export function set_view(matrix: vmath.matrix4): void;
/**
 * Set the render viewport to the specified rectangle.
 * @param x left corner
 * @param y bottom corner
 * @param width viewport width
 * @param height viewport height
 * @example ```lua
-- Set the viewport to the window dimensions.
render.set_viewport(0, 0, render.get_window_width(), render.get_window_height())
```
 */
export function set_viewport(x: number, y: number, width: number, height: number): void;
}declare namespace render {
export type constant_buffer = { [key: string]: any };
export type render_target = LuaUserdata & { __brand: "render_target" };
}

declare namespace resource {
export namespace animation {
/**
 * Whether to flip the animation horizontally. The default is false.
 */
export let flip_horizontal_: boolean;
/**
 * Whether to flip the animation vertically. The default is false.
 */
export let flip_vertical_: boolean;
/**
 * Animation frame rate. The default is 30.
 */
export let fps_: number;
/**
 * Non-inclusive last geometry index for the legacy contiguous frame range.
 */
export let frame_end_: number;
/**
 * First geometry index for the legacy contiguous frame range.
 */
export let frame_start_: number;
/**
 * Geometry indices for the animation frames.
 */
export let frames_: unknown;
/**
 * Animation height.
 */
export let height: number;
/**
 * Animation id.
 */
export let id: string;
/**
 * Playback mode. The default is `go.PLAYBACK_ONCE_FORWARD`.
 */
export let playback_: unknown;
/**
 * Animation width.
 */
export let width: number;
}export namespace animation_data {
/**
 * Whether the animation is flipped horizontally.
 */
export let flip_horizontal: boolean;
/**
 * Whether the animation is flipped vertically.
 */
export let flip_vertical: boolean;
/**
 * Animation frame rate.
 */
export let fps: number;
/**
 * Geometry indices for the animation frames.
 */
export let frames: unknown;
/**
 * Animation height.
 */
export let height: number;
/**
 * Animation id.
 */
export let id: string;
/**
 * Playback mode.
 */
export let playback: unknown;
/**
 * Animation width.
 */
export let width: number;
}export namespace atlas {
/**
 * Animations in the atlas.
 */
export let animations: unknown;
/**
 * Geometries that map to the texture data.
 */
export let geometries: unknown;
/**
 * Path to the texture resource, for example `"/main/my_texture.texturec"`.
 */
export let texture: string | hash;
}/**
 * Constructor-like function with two purposes:

Load the specified resource as part of loading the script
Create a resource reference that resolves to the hashed path of the run-time resource

⚠ This function can only be called within go.property function calls.
 * @param path optional resource path string to the resource
 * @returns a reference to the binary version of the resource
 * @example Load an atlas and set it to a sprite:
```lua
go.property("my_atlas", resource.atlas("/atlas.atlas"))
function init(self)
  go.set("#sprite", "image", self.my_atlas)
end
```

Load an atlas and set it to a gui:
```lua
go.property("my_atlas", resource.atlas("/atlas.atlas"))
function init(self)
  go.set("#gui", "textures", self.my_atlas, {key = "my_atlas"})
end
```
 */
export function atlas(path?: string): unknown;
export namespace atlas_data {
/**
 * Animations in the atlas.
 */
export let animations: unknown;
/**
 * Geometries that map to the texture data.
 */
export let geometries: unknown;
/**
 * Path to the texture resource.
 */
export let texture: string | hash;
}/**
 * Constructor-like function with two purposes:

Load the specified resource as part of loading the script
Create a resource reference that resolves to the hashed path of the run-time resource

⚠ This function can only be called within go.property function calls.
 * @param path optional resource path string to the resource
 * @returns a reference to the binary version of the resource
 * @example Set a unique buffer it to a sprite:
```lua
go.property("my_buffer", resource.buffer("/cube.buffer"))
function init(self)
  go.set("#mesh", "vertices", self.my_buffer)
end
```
 */
export function buffer(path?: string): unknown;
export namespace buffer_creation_params {
/**
 * Buffer to bind to the resource.
 */
export let buffer: unknown;
/**
 * Whether the resource takes ownership of the buffer. The default is true.
 */
export let transfer_ownership_: boolean;
}export namespace buffer_update_options {
/**
 * Whether the resource takes ownership of the buffer. The default is false.
 */
export let transfer_ownership_: boolean;
}/**
 * This function creates a new atlas resource that can be used in the same way as any atlas created during build time.
The path used for creating the atlas must be unique, trying to create a resource at a path that is already
registered will trigger an error. If the intention is to instead modify an existing atlas, use the resource.set_atlas
function. Also note that the path to the new atlas resource must have a '.texturesetc' extension,
meaning "/path/my_atlas" is not a valid path but "/path/my_atlas.texturesetc" is.
When creating the atlas, at least one geometry and one animation is required, and an error will be
raised if these requirements are not met. A reference to the resource will be held by the collection
that created the resource and will automatically be released when that collection is destroyed.
Note that releasing a resource essentially means decreasing the reference count of that resource,
and not necessarily that it will be deleted.
 * @param path The path to the resource.
 * @param table atlas creation data
 * @returns Returns the atlas resource path
 * @example Create a backing texture and an atlas
```lua
function init(self)
    -- create an empty texture
    local tparams = {
        width          = 128,
        height         = 128,
        type           = graphics.TEXTURE_TYPE_2D,
        format         = graphics.TEXTURE_FORMAT_RGBA,
    }
    local my_texture_id = resource.create_texture("/my_texture.texturec", tparams)

    -- optionally use resource.set_texture to upload data to texture

    -- create an atlas with one animation and one square geometry
    -- note that the function doesn't support hashes for the texture,
    -- you need to use a string for the texture path here aswell
    local aparams = {
        texture = "/my_texture.texturec",
        animations = {
            {
                id          = "my_animation",
                width       = 128,
                height      = 128,
                frames      = { 1 }
            }
        },
        geometries = {
            {
                id = 'idle0',
                width = 128,
                height = 128,
                pivot_x = 0.5,
                pivot_y = 0.5,
                vertices  = {
                    0,   0,
                    0,   128,
                    128, 128,
                    128, 0
                },
                uvs = {
                    0,   0,
                    0,   128,
                    128, 128,
                    128, 0
                },
                indices = {0,1,2,0,2,3}
            }
        }
    }
    local my_atlas_id = resource.create_atlas("/my_atlas.texturesetc", aparams)

    -- assign the atlas to the 'sprite' component on the same go
    go.set("#sprite", "image", my_atlas_id)
end
```
 */
export function create_atlas(path: string, table: { texture: string | hash; animations: {
												id: string;
												width: number;
												height: number;
												frame_start?: number;
												frame_end?: number;
												frames?: number[];
												playback?: number;
												fps?: number;
												flip_vertical?: boolean;
												flip_horizontal?: boolean;
											}[]; geometries: {
												id: string;
												width: number;
												height: number;
												pivot_x: number;
												pivot_y: number;
												rotated: boolean;
												vertices: number[] | LuaSet<number>;
												uvs: number[] | LuaSet<number>;
												indices: number[] | LuaSet<number>;
											}[] }): hash;
/**
 * This function creates a new buffer resource that can be used in the same way as any buffer created during build time.
The function requires a valid buffer created from either buffer.create or another pre-existing buffer resource.
By default, the new resource will take ownership of the buffer lua reference, meaning the buffer will not automatically be removed
when the lua reference to the buffer is garbage collected. This behaviour can be overruled by specifying 'transfer_ownership = false'
in the argument table. If the new buffer resource is created from a buffer object that is created by another resource,
the buffer object will be copied and the new resource will effectively own a copy of the buffer instead.
Note that the path to the new resource must have the '.bufferc' extension, "/path/my_buffer" is not a valid path but "/path/my_buffer.bufferc" is.
The path must also be unique, attempting to create a buffer with the same name as an existing resource will raise an error.
 * @param path The path to the resource.
 * @param table buffer-resource creation parameters
 * @returns Returns the buffer resource path
 * @example Create a buffer object and bind it to a buffer resource
```lua
function init(self)
    local size = 1
    local positions = {
        -- triangle 1
         size,  size, 0,
        -size, -size, 0,
         size, -size, 0,
        -- triangle 2
         size, size,  0,
        -size,  size, 0,
        -size, -size, 0,
    }

    local buffer_handle = buffer.create(#positions, {
        {
            name  = hash("position"),
            type  = buffer.VALUE_TYPE_FLOAT32,
            count = 3
        }
    })

    local stream = buffer.get_stream(buffer_handle, hash("position"))

    -- transfer vertex data to buffer
    for k=1,#positions do
        stream[k] = positions[k]
    end

    local my_buffer = resource.create_buffer("/my_buffer.bufferc", { buffer = buffer_handle })
    go.set("/go#mesh", "vertices", my_buffer)
end
```

Create a buffer resource from existing resource
```lua
function init(self)
    local res = resource.get_buffer("/my_buffer_path.bufferc")
    -- create a cloned buffer resource from another resource buffer
    local buf = reource.create_buffer("/my_cloned_buffer.bufferc", { buffer = res })
    -- assign cloned buffer to a mesh component
    go.set("/go#mesh", "vertices", buf)
end
```
 */
export function create_buffer(path: string, table: any): hash;
/**
 * Creates a sound data resource
Supported formats are .oggc, .opusc and .wavc
 * @param path the path to the resource. Must not already exist.
 * @param options optional sound-data parameters
 * @returns the resulting path hash to the resource
 * @example ```lua
function init(self)
    -- create a new sound resource, given the initial chunk of the file
    local relative_path = "/a/unique/resource/name.oggc"
    local hash = resource.create_sound_data(relative_path, { data = data, filesize = filesize, partial = true })
    go.set("#music", "sound", hash) -- override the previous sound resource
    sound.play("#music") -- start the playing
end
```
 */
export function create_sound_data(path: string, options?: any): hash;
/**
 * Creates a new texture resource that can be used in the same way as any texture created during build time.
The path used for creating the texture must be unique, trying to create a resource at a path that is already
registered will trigger an error. If the intention is to instead modify an existing texture, use the resource.set_texture
function. Also note that the path to the new texture resource must have a '.texturec' extension,
meaning "/path/my_texture" is not a valid path but "/path/my_texture.texturec" is.
If the texture is created without a buffer, the pixel data will be blank.
 * @param path The path to the resource.
 * @param table texture creation parameters
 * @param buffer optional buffer of precreated pixel data
 * @returns The path to the resource.
 * @example Check whether a texture format is supported by the device:
```lua
if graphics.TEXTURE_FORMAT_RGBA16F ~= nil then
    -- It is safe to use this format.
end
```

⚠ 3D textures are currently only supported on OpenGL and Vulkan adapters. Check whether the device supports 3D textures before using them:
```lua
if graphics.TEXTURE_TYPE_3D ~= nil then
    -- The device and graphics adapter support 3D textures.
end
```

How to create an 128x128 RGBA texture resource and assign it to a model
```lua
function init(self)
    local tparams = {
       width          = 128,
       height         = 128,
       type           = graphics.TEXTURE_TYPE_2D,
       format         = graphics.TEXTURE_FORMAT_RGBA,
   }
   local my_texture_id = resource.create_texture("/my_custom_texture.texturec", tparams)
   go.set("#model", "texture0", my_texture_id)
end
```

How to create an 128x128 floating point texture (RGBA32F) resource from a buffer object
```lua
function init(self)
    -- Create a new buffer with 4 components and FLOAT32 type
    local tbuffer = buffer.create(128 * 128, { {name=hash("rgba"), type=buffer.VALUE_TYPE_FLOAT32, count=4} } )
    local tstream = buffer.get_stream(tbuffer, hash("rgba"))

    -- Fill the buffer stream with some float values
    for y=1,128 do
        for x=1,128 do
            local index = (y-1) * 128 * 4 + (x-1) * 4 + 1
            tstream[index + 0] = 999.0
            tstream[index + 1] = -1.0
            tstream[index + 2] = 0.5
            tstream[index + 3] = 1.0
        end
    end

    -- Create a 2D Texture with a RGBA23F format
    local tparams = {
       width          = 128,
       height         = 128,
       type           = graphics.TEXTURE_TYPE_2D,
       format         = graphics.TEXTURE_FORMAT_RGBA32F,
   }

   -- Note that we pass the buffer as the last argument here!
   local my_texture_id = resource.create_texture("/my_custom_texture.texturec", tparams, tbuffer)

   -- assign the texture to a model
   go.set("#model", "texture0", my_texture_id)
end
```

How to create a 32x32x32 floating point 3D texture that can be used to generate volumetric data in a compute shader
```lua
function init(self)
    local t_volume = resource.create_texture("/my_backing_texture.texturec", {
        type   = graphics.TEXTURE_TYPE_IMAGE_3D,
        width  = 32,
        height = 32,
        depth  = 32,
        format = graphics.TEXTURE_FORMAT_RGBA32F,
        flags  = graphics.TEXTURE_USAGE_FLAG_STORAGE + graphics.TEXTURE_USAGE_FLAG_SAMPLE,
    })

    -- pass the backing texture to the render script
    msg.post("@render:", "add_textures", { t_volume })
end
```

How to create 512x512 texture array with 5 pages.
```lua
        local new_tex = resource.create_texture("/runtime/example_array.texturec", {
            type = graphics.TEXTURE_TYPE_2D_ARRAY,
            width = 512,
            height = 512,
            page_count = 5,
            format = graphics.TEXTURE_FORMAT_RGB,
        })
```
 */
export function create_texture(path: string, table: { type: number; width: number; height: number; depth: number; format: number; flags: number; max_mipmaps?: number; compression_type?: number }, buffer?: any): hash;
/**
 * Creates a new texture resource that can be used in the same way as any texture created during build time.
The path used for creating the texture must be unique, trying to create a resource at a path that is already
registered will trigger an error. If the intention is to instead modify an existing texture, use the resource.set_texture
function. Also note that the path to the new texture resource must have a '.texturec' extension,
meaning "/path/my_texture" is not a valid path but "/path/my_texture.texturec" is.
If the texture is created without a buffer, the pixel data will be blank.
The difference between the async version and resource.create_texture is that the texture data will be uploaded
in a graphics worker thread. The function will return a resource immediately that contains a 1x1 blank texture which can be used
immediately after the function call. When the new texture has been uploaded, the initial blank texture will be deleted and replaced with the
new texture. Be careful when using the initial texture handle handle as it will not be valid after the upload has finished.
 * @param path The path to the resource.
 * @param table texture creation parameters
 * @param buffer optional buffer of precreated pixel data
 * @param callback callback function invoked when the texture is created
 * @example Check whether a texture format is supported by the device:
```lua
if graphics.TEXTURE_FORMAT_RGBA16F ~= nil then
    -- It is safe to use this format.
end
```

⚠ 3D textures are currently only supported on OpenGL and Vulkan adapters. Check whether the device supports 3D textures before using them:
```lua
if graphics.TEXTURE_TYPE_3D ~= nil then
    -- The device and graphics adapter support 3D textures.
end
```

Create a texture resource asyncronously with a buffer and a callback
```lua
function callback(self, request_id, result)
    -- The resource has been updated with a new texture,
    -- so we can update other systems with the new handle,
    -- or update components to use the resource if we want
    local tinfo = resource.get_texture_info(result.path)
    msg.post("@render:", "set_backing_texture", tinfo.handle)
end
function init(self)
    -- Create a texture resource async
    local tparams = {
        width          = 128,
        height         = 128,
        type           = graphics.TEXTURE_TYPE_2D,
        format         = graphics.TEXTURE_FORMAT_RGBA,
    }

    -- Create a new buffer with 4 components
    local tbuffer = buffer.create(tparams.width * tparams.height, { {name=hash("rgba"), type=buffer.VALUE_TYPE_UINT8, count=4} } )
    local tstream = buffer.get_stream(tbuffer, hash("rgba"))

    -- Fill the buffer stream with some float values
    for y=1,tparams.width do
        for x=1,tparams.height do
            local index = (y-1) * 128 * 4 + (x-1) * 4 + 1
            tstream[index + 0] = 255
            tstream[index + 1] = 0
            tstream[index + 2] = 255
            tstream[index + 3] = 255
        end
    end
    -- create the texture
    local tpath, request_id = resource.create_texture_async("/my_texture.texturec", tparams, tbuffer, callback)
    -- at this point you can use the resource as-is, but note that the texture will be a blank 1x1 texture
    -- that will be removed once the new texture has been updated
    go.set("#model", "texture0", tpath)
end
```

Create a texture resource asyncronously without a callback
```lua
function init(self)
    -- Create a texture resource async
    local tparams = {
        width          = 128,
        height         = 128,
        type           = graphics.TEXTURE_TYPE_2D,
        format         = graphics.TEXTURE_FORMAT_RGBA,
    }

    -- Create a new buffer with 4 components
    local tbuffer = buffer.create(tparams.width * tparams.height, { {name=hash("rgba"), type=buffer.VALUE_TYPE_UINT8, count=4} } )
    local tstream = buffer.get_stream(tbuffer, hash("rgba"))

    -- Fill the buffer stream with some float values
    for y=1,tparams.width do
        for x=1,tparams.height do
            local index = (y-1) * 128 * 4 + (x-1) * 4 + 1
            tstream[index + 0] = 255
            tstream[index + 1] = 0
            tstream[index + 2] = 255
            tstream[index + 3] = 255
        end
    end
    -- create the texture
    local tpath, request_id = resource.create_texture_async("/my_texture.texturec", tparams, tbuffer)
    -- at this point you can use the resource as-is, but note that the texture will be a blank 1x1 texture
    -- that will be removed once the new texture has been updated
    go.set("#model", "texture0", tpath)
end
```
 */
export function create_texture_async(path: string, table: { type: number; width: number; height: number; depth: number; format: number; flags: number; max_mipmaps?: number; compression_type?: number }, buffer?: any, callback?: (this: any, request_id: number, resource: hash) => void): LuaMultiReturn<[hash, number]>;
/**
 * Constructor-like function with two purposes:

Load the specified resource as part of loading the script
Create a resource reference that resolves to the hashed path of the run-time resource

⚠ This function can only be called within go.property function calls.
 * @param path optional resource path string to the resource
 * @returns a reference to the binary version of the resource
 * @example Load a font and set it to a label:
```lua
go.property("my_font", resource.font("/font.font"))
function init(self)
  go.set("#label", "font", self.my_font)
end
```

Load a font and set it to a gui:
```lua
go.property("my_font", resource.font("/font.font"))
function init(self)
  go.set("#gui", "fonts", self.my_font, {key = "my_font"})
end
```
 */
export function font(path?: string): unknown;
export namespace geometry {
/**
 * Height of the image represented by the geometry. If omitted, it is calculated from the vertices.
 */
export let height_: number;
/**
 * Geometry name, used when matching animations between atlases.
 */
export let id_: string;
/**
 * Geometry indices where each group of three entries represents a triangle.
 */
export let indices: unknown;
/**
 * Horizontal pivot in unit coordinates. The default is 0.5.
 */
export let pivot_x_: number;
/**
 * Vertical pivot in unit coordinates. The default is 0.5.
 */
export let pivot_y_: number;
/**
 * Whether the image is rotated 90 degrees counter-clockwise in the atlas.
 */
export let rotated_: boolean;
/**
 * UV coordinates in image space as `{u0, v0, u1, v1, ...}`.
 */
export let uvs: unknown;
/**
 * Vertex coordinates in image space as `{px0, py0, px1, py1, ...}`.
 */
export let vertices: unknown;
/**
 * Width of the image represented by the geometry. If omitted, it is calculated from the vertices.
 */
export let width_: number;
}export namespace geometry_data {
/**
 * Height of the image represented by the geometry.
 */
export let height: number;
/**
 * Geometry indices where each group of three entries represents a triangle.
 */
export let indices: unknown;
/**
 * Horizontal pivot in unit coordinates.
 */
export let pivot_x: number;
/**
 * Vertical pivot in unit coordinates.
 */
export let pivot_y: number;
/**
 * Whether the image is rotated 90 degrees counter-clockwise in the atlas.
 */
export let rotated: boolean;
/**
 * UV coordinates in image space as `{u0, v0, u1, v1, ...}`.
 */
export let uvs: unknown;
/**
 * Vertex coordinates in image space as `{px0, py0, px1, py1, ...}`.
 */
export let vertices: unknown;
/**
 * Width of the image represented by the geometry.
 */
export let width: number;
}/**
 * Returns the atlas data for an atlas
 * @param path The path to the atlas resource
 * @returns atlas data
 */
export function get_atlas(path: hash | string): {texture: string | hash, animations: { id: string; width: number; height: number; frames: number[]; playback?: number; fps?: number; flip_vertical?: boolean; flip_horizontal?: boolean }, geometries: { vertices: number[] | LuaSet<number>; uvs: number[] | LuaSet<number>; indices: number[] | LuaSet<number> }[]};
/**
 * gets the buffer from a resource
 * @param path The path to the resource
 * @returns The resource buffer
 * @example How to get the data from a buffer
```lua
function init(self)

    local res_path = go.get("#mesh", "vertices")
    local buf = resource.get_buffer(res_path)
    local stream_positions = buffer.get_stream(buf, "position")

    for i=1,#stream_positions do
        print(i, stream_positions[i])
    end
end
```
 */
export function get_buffer(path: hash | string): unknown;
/**
 * Gets render target info from a render target resource path or a render target handle
 * @param path The path to the resource or a render target handle
 * @returns render-target information
 * @example Get the metadata from a render target resource
```lua
function init(self)
    local info = resource.get_render_target_info("/my_render_target.render_targetc")
    -- the info table contains meta data about all the render target attachments
    -- so it's not necessary to use resource.get_texture here, but we do it here
    -- just to show that it's possible:
    local info_attachment_1 = resource.get_texture_info(info.attachments[1].handle)
end
```

Get a texture attachment from a render target and set it on a model component
```lua
function init(self)
    local info = resource.get_render_target_info("/my_render_target.render_targetc")
    local attachment = info.attachments[1].texture
    -- you can also get texture info from the 'texture' field, since it's a resource hash
    local texture_info = resource.get_texture_info(attachment)
    go.set("#model", "texture0", attachment)
end
```
 */
export function get_render_target_info(path: hash | string | number): {handle: number, attachments: { handle: number; width: number; height: number; depth: number; mipmaps: number; type: number, buffer_type: number, texture?: hash }}[];
/**
 * Gets the text metrics from a font. Rich text markup is measured using its
visible text and font sizes. If markup cannot be parsed, the text is measured literally.
Inline sprites reserve their specified dimensions, or one em by default.
 * @param url the font to get the (unscaled) metrics from
 * @param text text to measure
 * @param options optional text-metric options
 * @returns measured text metrics
 * @example ```lua
function init(self)
    local font = go.get("#label", "font")
    local metrics = resource.get_text_metrics(font, "The quick brown fox\n jumps over the lazy dog")
    pprint(metrics)
end
```
 */
export function get_text_metrics(url: hash, text: string, options?: { width?: number; leading?: number; tracking?: number; line_break?: boolean }): {width: number, height: number, max_ascent: number, max_descent: number};
/**
 * Gets texture info from a texture resource path or a texture handle
 * @param path The path to the resource or a texture handle
 * @returns texture information
 * @example Create a new texture and get the metadata from it
```lua
function init(self)
    -- create an empty texture
    local tparams = {
        width          = 128,
        height         = 128,
        type           = graphics.TEXTURE_TYPE_2D,
        format         = graphics.TEXTURE_FORMAT_RGBA,
    }

    local my_texture_path = resource.create_texture("/my_texture.texturec", tparams)
    local my_texture_info = resource.get_texture_info(my_texture_path)

    -- my_texture_info now contains
    -- {
    --      handle = <the-numeric-handle>,
    --      width = 128,
    --      height = 128,
    --      depth = 1
    --      mipmaps = 1,
    --      page_count = 1,
    --      type = graphics.TEXTURE_TYPE_2D,
    --      flags = graphics.TEXTURE_USAGE_FLAG_SAMPLE
    -- }
end
```

Get the meta data from an atlas resource
```lua
function init(self)
    local my_atlas_info   = resource.get_atlas("/my_atlas.a.texturesetc")
    local my_texture_info = resource.get_texture_info(my_atlas_info.texture)

    -- my_texture_info now contains the information about the texture that is backing the atlas
end
```
 */
export function get_texture_info(path: hash | string | number): {handle: number, width: number, height: number, depth: number, page_count: number, mipmaps: number, flags: number, type: number};
/**
 * Loads the resource data for a specific resource.
 * @param path The path to the resource
 * @returns Returns the buffer stored on disc
 * @example ```lua
-- read custom resource data into buffer
local buffer = resource.load("/resources/datafile")
```

In order for the engine to include custom resources in the build process, you need
to specify them in the "game.project" settings file:
```lua
[project]
title = My project
version = 0.1
custom_resources = resources/,assets/level_data.json
```
 */
export function load(path: string): unknown;
/**
 * Constructor-like function with two purposes:

Load the specified resource as part of loading the script
Create a resource reference that resolves to the hashed path of the run-time resource

⚠ This function can only be called within go.property function calls.
 * @param path optional resource path string to the resource
 * @returns a reference to the binary version of the resource
 * @example Load a material and set it to a sprite:
```lua
go.property("my_material", resource.material("/material.material"))
function init(self)
  go.set("#sprite", "material", self.my_material)
end
```

Load a material resource and update a named material with the resource:
```lua
go.property("my_material", resource.material("/material.material"))
function init(self)
  go.set("#gui", "materials", self.my_material, {key = "my_material"})
end
```
 */
export function material(path?: string): unknown;
/**
 * Release a resource.
⚠ This is a potentially dangerous operation, releasing resources currently being used can cause unexpected behaviour.
 * @param path The path to the resource.
 */
export function release(path: hash | string): void;
/**
 * Constructor-like function with two purposes:

Load the specified resource as part of loading the script
Create a resource reference that resolves to the hashed path of the run-time resource

⚠ This function can only be called within go.property function calls.
 * @param path optional resource path string to the resource
 * @returns a reference to the binary version of the resource
 * @example Set a render target color attachment as a model texture:
```lua
go.property("my_render_target", resource.render_target("/rt.render_target"))
function init(self)
  local rt_info = resource.get_render_target_info(self.my_render_target)
  go.set("#model", "texture0", rt_info.attachments[1].texture)
end
```
 */
export function render_target(path?: string): unknown;
export namespace render_target_attachment_info {
/**
 * Render-target buffer type.
 */
export let buffer_type: unknown;
/**
 * Texture depth or layer count.
 */
export let depth: number;
/**
 * Texture usage flags.
 */
export let flags: unknown;
/**
 * Opaque texture handle.
 */
export let handle: number;
/**
 * Texture height.
 */
export let height: number;
/**
 * Number of mipmaps.
 */
export let mipmaps: number;
/**
 * Texture page count.
 */
export let page_count: number;
/**
 * Backing texture resource, when present.
 */
export let texture_: hash;
/**
 * Texture type.
 */
export let type: unknown;
/**
 * Texture width.
 */
export let width: number;
}export namespace render_target_info {
/**
 * Render-target attachments.
 */
export let attachments: unknown;
/**
 * Opaque render-target handle.
 */
export let handle: number;
/**
 * Effective sample count shared by all render-target attachments.
 */
export let sample_count: number;
}/**
 * Sets the resource data for a specific resource
 * @param path The path to the resource
 * @param buffer The buffer of precreated data, suitable for the intended resource type
 * @example Assuming the folder "/res" is added to the project custom resources:
```lua
-- load a texture resource and set it on a sprite
local buffer = resource.load("/res/new.texturec")
resource.set(go.get("#sprite", "texture0"), buffer)
```
 */
export function set(path: string | hash, buffer: any): void;
/**
 * Sets the data for a specific atlas resource. Setting new atlas data is specified by passing in
a texture path for the backing texture of the atlas, a list of geometries and a list of animations
that map to the entries in the geometry list. The geometry entries are represented by three lists:
vertices, uvs and indices that together represent triangles that are used in other parts of the
engine to produce render objects from.
Vertex and uv coordinates for the geometries are expected to be
in pixel coordinates where 0,0 is the top left corner of the texture.
There is no automatic padding or margin support when setting custom data,
which could potentially cause filtering artifacts if used with a material sampler that has linear filtering.
If that is an issue, you need to calculate padding and margins manually before passing in the geometry data to
this function.
 * @param path The path to the atlas resource
 * @param table atlas data
 * @example Add a new animation to an existing atlas
```lua
function init(self)
    local data = resource.get_atlas("/main/my_atlas.a.texturesetc")
    local my_animation = {
        id          = "my_new_animation",
        width       = 128,
        height      = 128,
        frame_start = 1,
        frame_end   = 6,
        playback    = go.PLAYBACK_LOOP_PINGPONG,
        fps         = 8
    }
    table.insert(data.animations, my_animation)
    resource.set_atlas("/main/my_atlas.a.texturesetc", data)
end
```

Sets atlas data for a 256x256 texture with a single animation being rendered as a quad
```lua
function init(self)
    local params = {
        texture = "/main/my_256x256_texture.texturec",
        animations = {
            {
                id          = "my_animation",
                width       = 256,
                height      = 256,
                frames      = { 1 }
            }
        },
        geometries = {
            {
                vertices = {
                    0,   0,
                    0,   256,
                    256, 256,
                    256, 0
                },
                uvs = {
                    0, 0,
                    0, 256,
                    256, 256,
                    256, 0
                },
                indices = { 0,1,2,0,2,3 }
            }
        }
    }
    resource.set_atlas("/main/test.a.texturesetc", params)
end
```
 */
export function set_atlas(path: hash | string, table: { texture: string | hash; animations: { id: string; width: number; height: number; frame_start?: number; frame_end?: number; frames?: number[]; playback?: number; fps?: number; flip_vertical?: boolean; flip_horizontal?: boolean }; geometries: { vertices: number[] | LuaSet<number>; uvs: number[] | LuaSet<number>; indices: number[] | LuaSet<number> }[] }): void;
/**
 * Sets the buffer of a resource. By default, setting the resource buffer will either copy the data from the incoming buffer object
to the buffer stored in the destination resource, or make a new buffer object if the sizes between the source buffer and the destination buffer
stored in the resource differs. In some cases, e.g performance reasons, it might be beneficial to just set the buffer object on the resource without copying or cloning.
To achieve this, set the `transfer_ownership` flag to true in the argument table. Transferring ownership from a lua buffer to a resource with this function
works exactly the same as resource.create_buffer: the destination resource will take ownership of the buffer held by the lua reference, i.e the buffer will not automatically be removed
when the lua reference to the buffer is garbage collected.
Note: When setting a buffer with `transfer_ownership = true`, the currently bound buffer in the resource will be destroyed.
 * @param path The path to the resource
 * @param buffer The resource buffer
 * @param table optional buffer-resource update options
 * @example How to set the data from a buffer
```lua
local function fill_stream(stream, verts)
    for key, value in ipairs(verts) do
        stream[key] = verts[key]
    end
end

function init(self)

    local res_path = go.get("#mesh", "vertices")

    local positions = {
         1, -1, 0,
         1,  1, 0,
         -1, -1, 0
    }

    local num_verts = #positions / 3

    -- create a new buffer
    local buf = buffer.create(num_verts, {
        { name = hash("position"), type=buffer.VALUE_TYPE_FLOAT32, count = 3 }
    })

    local buf = resource.get_buffer(res_path)
    local stream_positions = buffer.get_stream(buf, "position")

    fill_stream(stream_positions, positions)

    resource.set_buffer(res_path, buf)
end
```
 */
export function set_buffer(path: hash | string, buffer: any, table?: any): void;
/**
 * Update internal sound resource (wavc/oggc/opusc) with new data
 * @param path The path to the resource
 * @param buffer A lua string containing the binary sound data
 */
export function set_sound(path: hash | string, buffer: string): void;
/**
 * Sets the pixel data for a specific texture.
 * @param path The path to the resource
 * @param table texture update parameters
 * @param buffer The buffer of precreated pixel data
⚠ To update a cube map texture you need to pass in six times the amount of data via the buffer, since a cube map has six sides!
⚠ 3D textures are currently only supported on OpenGL and Vulkan adapters.
 * @example Check whether a texture format is supported by the device:
```lua
if graphics.TEXTURE_FORMAT_RGBA16F ~= nil then
    -- It is safe to use this format.
end
```

Check whether the device supports 3D textures before using them:
```lua
if graphics.TEXTURE_TYPE_3D ~= nil then
    -- The device and graphics adapter support 3D textures.
end
```

How to set all pixels of an atlas
```lua
function init(self)
  self.height = 128
  self.width = 128
  self.buffer = buffer.create(self.width * self.height, { {name=hash("rgb"), type=buffer.VALUE_TYPE_UINT8, count=3} } )
  self.stream = buffer.get_stream(self.buffer, hash("rgb"))

  for y=1,self.height do
      for x=1,self.width do
          local index = (y-1) * self.width * 3 + (x-1) * 3 + 1
          self.stream[index + 0] = 0xff
          self.stream[index + 1] = 0x80
          self.stream[index + 2] = 0x10
      end
  end

  local resource_path = go.get("#model", "texture0")
  local args = { width=self.width, height=self.height, type=graphics.TEXTURE_TYPE_2D, format=graphics.TEXTURE_FORMAT_RGB, num_mip_maps=1 }
  resource.set_texture( resource_path, args, self.buffer )
end
```

How to update a specific region of an atlas by using the x,y values. Assumes the already set atlas is a 128x128 texture.
```lua
function init(self)
  self.x = 16
  self.y = 16
  self.height = 128 - self.x * 2
  self.width = 128 - self.y * 2
  self.buffer = buffer.create(self.width * self.height, { {name=hash("rgb"), type=buffer.VALUE_TYPE_UINT8, count=3} } )
  self.stream = buffer.get_stream(self.buffer, hash("rgb"))

  for y=1,self.height do
      for x=1,self.width do
          local index = (y-1) * self.width * 3 + (x-1) * 3 + 1
          self.stream[index + 0] = 0xff
          self.stream[index + 1] = 0x80
          self.stream[index + 2] = 0x10
      end
  end

  local resource_path = go.get("#model", "texture0")
  local args = { width=self.width, height=self.height, x=self.x, y=self.y, type=graphics.TEXTURE_TYPE_2D, format=graphics.TEXTURE_FORMAT_RGB, num_mip_maps=1 }
  resource.set_texture(resource_path, args, self.buffer )
end
```

Update a texture from a buffer resource
```lua
go.property("my_buffer", resource.buffer("/my_default_buffer.buffer"))

function init(self)
    local resource_path = go.get("#model", "texture0")
    -- the "my_buffer" resource is expected to hold 128 * 128 * 3 bytes!
    local args = {
         width  = 128,
         height = 128,
         type   = graphics.TEXTURE_TYPE_2D,
         format = graphics.TEXTURE_FORMAT_RGB
     }
    -- Note that the extra resource.get_buffer call is a requirement here
    -- since the "self.my_buffer" is just pointing to a buffer resource path
    -- and not an actual buffer object or buffer resource.
    resource.set_texture(resource_path, args, resource.get_buffer(self.my_buffer))
end
```

Update an existing 3D texture from a lua buffer
```lua
function init(self)
    -- create a buffer that can hold the data of a 8x8x8 texture
    local tbuffer = buffer.create(8 * 8 * 8, { {name=hash("rgba"), type=buffer.VALUE_TYPE_FLOAT32, count=4} } )
    local tstream = buffer.get_stream(tbuffer, hash("rgba"))

    -- populate the buffer with some data
    local index = 1
    for z=1,8 do
        for y=1,8 do
            for x=1,8 do
                tstream[index + 0] = x
                tstream[index + 1] = y
                tstream[index + 2] = z
                tstream[index + 3] = 1.0
                index = index + 4
            end
        end
    end

    local t_args = {
        type   = graphics.TEXTURE_TYPE_IMAGE_3D,
        width  = 8,
        height = 8,
        depth  = 8,
        format = graphics.TEXTURE_FORMAT_RGBA32F
    }

    -- This expects that the texture resource "/my_3d_texture.texturec" already exists
    -- and is a 3D texture resource. To create a dynamic 3D texture resource
    -- use the "resource.create_texture" function.
    resource.set_texture("/my_3d_texture.texturec", t_args, tbuffer)
end
```

Update texture 2nd array page with loaded texture from png
```lua
    -- new_tex is resource handle of texture which was created via resource.create_resource
    local tex_path = "/bundle_resources/page_02.png"
    local data = sys.load_resource(tex_path)
    local buf = image.load_buffer(data)
    resource.set_texture(new_tex, {
        type = graphics.TEXTURE_TYPE_2D_ARRAY,
        width = buf.width,
        height = buf.height,
        page = 1,
        format = graphics.TEXTURE_FORMAT_RGB
    }, buf.buffer)
    go.set("#mesh", "texture0", new_tex)
```
 */
export function set_texture(path: hash | string, table: { type: number; width: number; height: number; format: number; x?: number; y?: number; z?: number; page?: number; mipmap?: number; compression_type?: number }, buffer: any): void;
export namespace sound_data_options {
/**
 * Raw sound file data, including the file header.
 */
export let data_: string;
/**
 * Complete file size when `data` is partial.
 */
export let filesize_: number;
/**
 * Whether `data` contains only the initial file chunk.
 */
export let partial_: boolean;
}export namespace text_metrics {
/**
 * Text height.
 */
export let height: number;
/**
 * Maximum ascent.
 */
export let max_ascent: number;
/**
 * Maximum descent.
 */
export let max_descent: number;
/**
 * Text width.
 */
export let width: number;
}export namespace text_metrics_options {
/**
 * Line leading. The default is 1.
 */
export let leading_: number;
/**
 * Whether to account for line breaks. The default is false.
 */
export let line_break_: boolean;
/**
 * Character tracking. The default is 0.
 */
export let tracking_: number;
/**
 * Text-field width; unused when `line_break` is false.
 */
export let width_: number;
}/**
 * Constructor-like function with two purposes:

Load the specified resource as part of loading the script
Create a resource reference that resolves to the hashed path of the run-time resource

⚠ This function can only be called within go.property function calls.
 * @param path optional resource path string to the resource
 * @returns a reference to the binary version of the resource
 * @example Load a texture and set it to a model:
```lua
go.property("my_texture", resource.texture("/texture.png"))
function init(self)
  go.set("#model", "texture0", self.my_texture)
end
```
 */
export function texture(path?: string): unknown;
export namespace texture_creation_params {
/**
 * Compression used by the supplied buffer. The default is graphics.COMPRESSION_TYPE_DEFAULT.
 */
export let compression_type_: unknown;
/**
 * Texture depth; used by 3D texture types and must be greater than zero.
 */
export let depth_: number;
/**
 * Creation-usage hints. The default is graphics.TEXTURE_USAGE_FLAG_SAMPLE.
 */
export let flags_: unknown;
/**
 * Texture format. Device-specific unsupported constants evaluate to `nil`.
 */
export let format: unknown;
/**
 * Texture height in pixels; must be greater than zero.
 */
export let height: number;
/**
 * Maximum mipmap count. The default is zero.
 */
export let max_mipmaps_: number;
/**
 * Number of pages for a 2D array texture.
 */
export let page_count_: number;
/**
 * Texture type.
 */
export let type: unknown;
/**
 * Texture width in pixels; must be greater than zero.
 */
export let width: number;
}export namespace texture_creation_result {
/**
 * Created texture resource path.
 */
export let path: hash;
}export namespace texture_info {
/**
 * Texture depth or layer count.
 */
export let depth: number;
/**
 * Texture usage flags.
 */
export let flags: unknown;
/**
 * Opaque texture handle.
 */
export let handle: number;
/**
 * Texture height.
 */
export let height: number;
/**
 * Number of mipmaps.
 */
export let mipmaps: number;
/**
 * Texture page count.
 */
export let page_count: number;
/**
 * Texture type.
 */
export let type: unknown;
/**
 * Texture width.
 */
export let width: number;
}export namespace texture_update_params {
/**
 * Compression used by the supplied buffer. The default is graphics.COMPRESSION_TYPE_DEFAULT.
 */
export let compression_type_: unknown;
/**
 * Update depth for a 3D texture.
 */
export let depth_: number;
/**
 * Texture format. Device-specific unsupported constants evaluate to `nil`.
 */
export let format: unknown;
/**
 * Update height in pixels.
 */
export let height: number;
/**
 * Mipmap level to update.
 */
export let mipmap_: number;
/**
 * Zero-based page of a 2D array texture.
 */
export let page_: number;
/**
 * Texture type.
 */
export let type: unknown;
/**
 * Update width in pixels.
 */
export let width: number;
/**
 * X offset in pixels.
 */
export let x_: number;
/**
 * Y offset in pixels.
 */
export let y_: number;
/**
 * Z offset for a 3D texture.
 */
export let z_: number;
}/**
 * Constructor-like function with two purposes:

Load the specified resource as part of loading the script
Create a resource reference that resolves to the hashed path of the run-time resource

⚠ This function can only be called within go.property function calls.
 * @param path optional resource path string to the resource
 * @returns a reference to the binary version of the resource
 * @example Load tile source and set it to a tile map:
```lua
go.property("my_tile_source", resource.tile_source("/tilesource.tilesource"))
function init(self)
  go.set("#tilemap", "tile_source", self.my_tile_source)
end
```
 */
export function tile_source(path?: string): unknown;
}

declare namespace socket {
/**
 * This constant contains the maximum number of sockets that the select function can handle.
 * @param value
 */
export const _SETSIZE: number;
/**
 * This constant has a string describing the current LuaSocket version.
 * @param value
 */
export function _VERSION(value: string): void;
/**
 * This function is a shortcut that creates and returns a TCP client object connected to a remote
address at a given port. Optionally, the user can also specify the local address and port to
bind (`locaddr` and `locport`), or restrict the socket family to `"inet"` or `"inet6"`.
Without specifying family to connect, whether a tcp or tcp6 connection is created depends on
your system configuration.
 * @param address the address to connect to.
 * @param port the port to connect to.
 * @param locaddr optional local address to bind to.
 * @param locport optional local port to bind to.
 * @param family optional socket family to use, `"inet"` or `"inet6"`.
 * @returns a new IPv6 TCP client object, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
export function connect(address: string, port: number, locaddr?: string, locport?: number, family?: string): LuaMultiReturn<[unknown | undefined, string | undefined]>;
/**
 * Returns the time in seconds, relative to the system epoch (Unix epoch time since January 1, 1970 (UTC) or Windows file time since January 1, 1601 (UTC)).
You should use the values returned by this function for relative measurements only.
 * @returns the number of seconds elapsed.
 * @example How to use the gettime() function to measure running time:
```lua
t = socket.gettime()
-- do stuff
print(socket.gettime() - t .. " seconds elapsed")
```
 */
export function gettime(): number;
/**
 * This function creates and returns a clean try function that allows for cleanup before the exception is raised.
The `finalizer` function will be called in protected mode (see protect).
 * @param finalizer a function that will be called before the try throws the exception.
 * @example Perform operations on an open socket ```lua
c```:
```lua
-- create a try function that closes 'c' on error
local try = socket.newtry(function() c:close() end)
-- do everything reassured c will be closed
try(c:send("hello there?\r\n"))
local answer = try(c:receive())
...
try(c:send("good bye\r\n"))
c:close()
```
 */
export function newtry(finalizer: (...args: any[]) => any): (...args: any[]) => unknown;
/**
 * Converts a function that throws exceptions into a safe function. This function only catches exceptions thrown by try functions. It does not catch normal Lua errors.
⚠ Beware that if your function performs some illegal operation that raises an error, the protected function will catch the error and return it as a string. This is because try functions uses errors as the mechanism to throw exceptions.
 * @param func a function that calls a try function (or assert, or error) to throw exceptions.
 * @example ```lua
local dostuff = socket.protect(function()
    local try = socket.newtry()
    local c = try(socket.connect("myserver.com", 80))
    try = socket.newtry(function() c:close() end)
    try(c:send("hello?\r\n"))
    local answer = try(c:receive())
    c:close()
end)

local n, error = dostuff()
```
 */
export function protect(func: (...args: any[]) => any): (...args: any[]) => LuaMultiReturn<[undefined, string]>;
/**
 * The function returns a list with the sockets ready for reading, a list with the sockets ready for writing and an error message. The error message is "timeout" if a timeout condition was met and nil otherwise. The returned tables are doubly keyed both by integers and also by the sockets themselves, to simplify the test if a specific socket has changed status.
`Recvt` and `sendt` parameters can be empty tables or `nil`. Non-socket values (or values with non-numeric indices) in these arrays will be silently ignored.
The returned tables are doubly keyed both by integers and also by the sockets themselves, to simplify the test if a specific socket has changed status.
⚠ This function can monitor a limited number of sockets, as defined by the constant socket._SETSIZE. This number may be as high as 1024 or as low as 64 by default, depending on the system. It is usually possible to change this at compile time. Invoking select with a larger number of sockets will raise an error.
⚠ A known bug in WinSock causes select to fail on non-blocking TCP sockets. The function may return a socket as writable even though the socket is not ready for sending.
⚠ Calling select with a server socket in the receive parameter before a call to accept does not guarantee accept will return immediately. Use the settimeout method or accept might block forever.
⚠ If you close a socket and pass it to select, it will be ignored.
(Using select with non-socket objects: Any object that implements `getfd` and `dirty` can be used with select, allowing objects from other libraries to be used within a socket.select driven loop.)
 * @param recvt array with the sockets or compatible objects to test for characters available for reading.
 * @param sendt array with sockets or compatible objects that are watched to see if it is OK to immediately write on them.
 * @param timeout the maximum amount of time (in seconds) to wait for a change in status. Nil, negative or omitted timeout value allows the function to block indefinitely.
 * @returns sockets ready for reading, keyed both by array index and by socket. & sockets ready for writing, keyed both by array index and by socket. & an error message. "timeout" if a timeout condition was met, otherwise `nil`.
 */
export function select(recvt: any, sendt: any, timeout?: number): LuaMultiReturn<[unknown | unknown | unknown, unknown | unknown | unknown, string | undefined]>;
/**
 * This function drops a number of arguments and returns the remaining.
It is useful to avoid creation of dummy variables:
`D` is the number of arguments to drop. `Ret1` to `retN` are the arguments.
The function returns `retD+1` to `retN`.
 * @param d the number of arguments to drop.
 * @param __ the values from which to drop arguments.
 * @returns the remaining values after the first `d` values are dropped.
 * @example Instead of doing the following with dummy variables:
```lua
-- get the status code and separator from SMTP server reply
local dummy1, dummy2, code, sep = string.find(line, "^(%d%d%d)(.?)")
```

You can skip a number of variables:
```lua
-- get the status code and separator from SMTP server reply
local code, sep = socket.skip(2, string.find(line, "^(%d%d%d)(.?)"))
```
 */
export function skip(d: number, __: any): any;
/**
 * Freezes the program execution during a given amount of time.
 * @param time the number of seconds to sleep for.
 */
export function sleep(time: number): void;
/**
 * Creates and returns an IPv4 TCP master object. A master object can be transformed into a server object with the method `listen` (after a call to `bind`) or into a client object with the method `connect`. The only other method supported by a master object is the `close` method.
 * @returns a new IPv4 TCP master object, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
export function tcp(): LuaMultiReturn<[unknown | undefined, string | undefined]>;
/**
 * Creates and returns an IPv6 TCP master object. A master object can be transformed into a server object with the method `listen` (after a call to `bind`) or into a client object with the method connect. The only other method supported by a master object is the close method.
Note: The TCP object returned will have the option "ipv6-v6only" set to true.
 * @returns a new IPv6 TCP master object, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
export function tcp6(): LuaMultiReturn<[unknown | undefined, string | undefined]>;
/**
 * Creates and returns an unconnected IPv4 UDP object. Unconnected objects support the `sendto`, `receive`, `receivefrom`, `getoption`, `getsockname`, `setoption`, `settimeout`, `setpeername`, `setsockname`, and `close` methods. The `setpeername` method is used to connect the object.
 * @returns a new unconnected IPv4 UDP object, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
export function udp(): LuaMultiReturn<[unknown | undefined, string | undefined]>;
/**
 * Creates and returns an unconnected IPv6 UDP object. Unconnected objects support the `sendto`, `receive`, `receivefrom`, `getoption`, `getsockname`, `setoption`, `settimeout`, `setpeername`, `setsockname`, and `close` methods. The `setpeername` method is used to connect the object.
Note: The UDP object returned will have the option "ipv6-v6only" set to true.
 * @returns a new unconnected IPv6 UDP object, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
export function udp6(): LuaMultiReturn<[unknown | undefined, string | undefined]>;
export namespace dns {
export namespace address_info {
/**
 * resolved IP address
 */
export let addr: string;
/**
 * `"inet"` for IPv4 or `"inet6"` for IPv6
 */
export let family: string;
}/**
 * This function converts a host name to IPv4 or IPv6 address.
The supplied address can be an IPv4 or IPv6 address or host name.
In case of error, the function returns nil followed by an error message.
 * @param address a hostname or an IPv4 or IPv6 address.
 * @returns resolver information, or `nil` on error & the error message, or `nil` if no error occurred.
 */
export function getaddrinfo(address: string): LuaMultiReturn<[unknown | undefined, string | undefined]>;
/**
 * Returns the standard host name for the machine as a string.
 * @returns the host name for the machine.
 */
export function gethostname(): string;
/**
 * This function converts an address to host name.
The supplied address can be an IPv4 or IPv6 address or host name.
The function returns a table with all information returned by the resolver:
`{
  [1] = host-name-1,
  ...
  [n] = host-name-n,
}
`
 * @param address a hostname or an IPv4 or IPv6 address.
 * @returns a table with all information returned by the resolver, or if an error occurs, `nil`. & the error message, or `nil` if no error occurred.
 */
export function getnameinfo(address: string): LuaMultiReturn<[unknown | undefined, string | undefined]>;
export namespace host_info {
/**
 * host aliases
 */
export let alias: unknown;
/**
 * resolved IPv4 addresses
 */
export let ip: unknown;
/**
 * canonical host name
 */
export let name: string;
}/**
 * This function converts from an IPv4 address to host name.
The address can be an IPv4 address or a host name.
 * @param address an IPv4 address or host name.
 * @returns the canonic host name of the given address, or `nil` in case of an error. & resolver information, or an error message string
 */
export function tohostname(address: string): LuaMultiReturn<[string | undefined, unknown | string]>;
/**
 * This function converts a host name to IPv4 address.
The address can be an IP address or a host name.
 * @param address a hostname or an IP address.
 * @returns the first IP address found for the hostname, or `nil` in case of an error. & resolver information, or an error message string
 */
export function toip(address: string): LuaMultiReturn<[string | undefined, unknown | string]>;
}
class client {
/**
 * Closes the TCP object. The internal socket used by the object is closed and the local address to which the object was bound is made available to other applications. No further operations (except for further calls to the close method) are allowed on a closed socket.
⚠ It is important to close all used sockets once they are not needed, since, in many systems, each socket uses a file descriptor, which are limited system resources. Garbage-collected objects are automatically closed before destruction, though.
 * @returns the value `1`.
 */
close(): number;
/**
 * Check the read buffer status.
⚠ This is an internal method, any use is unlikely to be portable.
 * @returns `true` if there is any data in the read buffer, `false` otherwise.
 */
dirty(): boolean;
/**
 * Returns the underlying socket descriptor or handle associated to the object.
⚠ This is an internal method, any use is unlikely to be portable.
 * @returns the descriptor or handle. In case the object has been closed, the return will be -1.
 */
getfd(): number;
/**
 * Gets options for the TCP object. See client:setoption for description of the option names and values.
 * @param option the name of the option to get:

`"keepalive"`
`"linger"`
`"reuseaddr"`
`"tcp-nodelay"`

 * @returns the option value, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
getoption(option: string): LuaMultiReturn<[any | undefined, string | undefined]>;
/**
 * Returns information about the remote side of a connected client object.
⚠ It makes no sense to call this method on server objects.
 * @returns the IP address of the peer, or `nil` in case of error. & the peer port number, or the error message in case of error. & the socket family (`"inet"` or `"inet6"`), or `nil` in case of error.
 */
getpeername(): LuaMultiReturn<[string | undefined, number | string, string | undefined]>;
/**
 * Returns the local address information associated to the object.
 * @returns the local IP address, or `nil` in case of error. & the local port, or the error message in case of error. & the socket family (`"inet"` or `"inet6"`), or `nil` in case of error.
 */
getsockname(): LuaMultiReturn<[string | undefined, string, string | undefined]>;
/**
 * Returns accounting information on the socket, useful for throttling of bandwidth.
 * @returns the number of bytes received. & the number of bytes sent. & the age of the socket object in seconds.
 */
getstats(): LuaMultiReturn<[number, number, number]>;
/**
 * Reads data from a client object, according to the specified `read pattern`. Patterns follow the Lua file I/O format, and the difference in performance between patterns is negligible.
 * @param pattern the read pattern that can be any of the following:

`"*a"`
reads from the socket until the connection is closed. No end-of-line translation is performed;
`"*l"`
reads a line of text from the socket. The line is terminated by a LF character (ASCII 10), optionally preceded by a CR character (ASCII 13). The CR and LF characters are not included in the returned line. In fact, all CR characters are ignored by the pattern. This is the default pattern;
`number`
causes the method to read a specified number of bytes from the socket.

 * @param prefix an optional string to be concatenated to the beginning of any received data before return.
 * @returns the received pattern, or `nil` in case of error. & the error message, or `nil` if no error occurred. The error message can be the string `"closed"` in case the connection was closed before the transmission was completed or the string `"timeout"` in case there was a timeout during the operation. & a (possibly empty) string containing the partial that was received, or `nil` if no error occurred.
 */
receive(pattern?: string | number, prefix?: string): LuaMultiReturn<[string | undefined, string | undefined, string | undefined]>;
/**
 * Sends data through client object.
The optional arguments i and j work exactly like the standard string.sub Lua function to allow the selection of a substring to be sent.
⚠ Output is not buffered. For small strings, it is always better to concatenate them in Lua (with the `..` operator) and send the result in one call instead of calling the method several times.
 * @param data the string to be sent.
 * @param i optional starting index of the string.
 * @param j optional end index of string.
 * @returns the index of the last byte within [i, j] that has been sent, or `nil` in case of error. Notice that, if `i` is 1 or absent, this is effectively the total number of bytes sent. & the error message, or `nil` if no error occurred. The error message can be `"closed"` in case the connection was closed before the transmission was completed or the string `"timeout"` in case there was a timeout during the operation. & in case of error, the index of the last byte within [i, j] that has been sent. You might want to try again from the byte following that. `nil` if no error occurred.
 */
send(data: string, i?: number, j?: number): LuaMultiReturn<[number | undefined, string | undefined, number | undefined]>;
/**
 * Sets the underling socket descriptor or handle associated to the object. The current one is simply replaced, not closed, and no other change to the object state is made
 * @param handle the descriptor or handle to set.
 */
setfd(handle: number): void;
/**
 * Sets options for the TCP object. Options are only needed by low-level or time-critical applications. You should only modify an option if you are sure you need it.
 * @param option the name of the option to set. The value is provided in the `value` parameter:

`"keepalive"`
Setting this option to `true` enables the periodic transmission of messages on a connected socket. Should the connected party fail to respond to these messages, the connection is considered broken and processes using the socket are notified;
`"linger"`
Controls the action taken when unsent data are queued on a socket and a close is performed. The value is a table with the following keys:


boolean `on`
number `timeout` (seconds)

If the 'on' field is set to true, the system will block the process on the close attempt until it is able to transmit the data or until `timeout` has passed. If 'on' is false and a close is issued, the system will process the close in a manner that allows the process to continue as quickly as possible. It is not advised to set this to anything other than zero;

`"reuseaddr"`
Setting this option indicates that the rules used in validating addresses supplied in a call to `bind` should allow reuse of local addresses;
`"tcp-nodelay"`
Setting this option to `true` disables the Nagle's algorithm for the connection;
`"ipv6-v6only"`
Setting this option to `true` restricts an inet6 socket to sending and receiving only IPv6 packets.

 * @param value the value to set for the specified option.
 * @returns the value `1`, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
setoption(option: string, value?: any): LuaMultiReturn<[number | undefined, string | undefined]>;
/**
 * Resets accounting information on the socket, useful for throttling of bandwidth.
 * @param received the new number of bytes received, or `nil` to preserve it.
 * @param sent the new number of bytes sent, or `nil` to preserve it.
 * @param age the new age in seconds, or `nil` to preserve it.
 * @returns the value `1`.
 */
setstats(received?: number | undefined, sent?: number | undefined, age?: number | undefined): number;
/**
 * Changes the timeout values for the object. By default, all I/O operations are blocking. That is, any call to the methods `send`, `receive`, and `accept` will block indefinitely, until the operation completes. The `settimeout` method defines a limit on the amount of time the I/O methods can block. When a timeout is set and the specified amount of time has elapsed, the affected methods give up and fail with an error code.
There are two timeout modes and both can be used together for fine tuning.
⚠ Although timeout values have millisecond precision in LuaSocket, large blocks can cause I/O functions not to respect timeout values due to the time the library takes to transfer blocks to and from the OS and to and from the Lua interpreter. Also, function that accept host names and perform automatic name resolution might be blocked by the resolver for longer than the specified timeout value.
 * @param value the amount of time to wait, in seconds. The `nil` timeout value allows operations to block indefinitely. Negative timeout values have the same effect.
 * @param mode optional timeout mode to set:

`"b"`
block timeout. Specifies the upper limit on the amount of time LuaSocket can be blocked by the operating system while waiting for completion of any single I/O operation. This is the default mode;
`"t"`
total timeout. Specifies the upper limit on the amount of time LuaSocket can block a Lua script before returning from a call.

 * @returns the value `1`.
 */
settimeout(value?: number | undefined, mode?: string): number;
/**
 * Shuts down part of a full-duplex connection.
 * @param mode which way of the connection should be shut down:

`"both"`
disallow further sends and receives on the object. This is the default mode;
`"send"`
disallow further sends on the object;
`"receive"`
disallow further receives on the object.

 * @returns the value `1`.
 */
shutdown(mode: string): number;
}
class connected {
/**
 * Closes a UDP object. The internal socket used by the object is closed and the local address to which the object was bound is made available to other applications. No further operations (except for further calls to the close method) are allowed on a closed socket.
⚠ It is important to close all used sockets once they are not needed, since, in many systems, each socket uses a file descriptor, which are limited system resources. Garbage-collected objects are automatically closed before destruction, though.
 * @returns the value `1`.
 */
close(): number;
/**
 * Gets an option value from the UDP object. See connected:setoption for description of the option names and values.
 * @param option the name of the option to get:

`"dontroute"`
`"broadcast"`
`"reuseaddr"`
`"reuseport"`
`"ip-multicast-loop"`
`"ipv6-v6only"`
`"ip-multicast-if"`
`"ip-multicast-ttl"`
`"ip-add-membership"`
`"ip-drop-membership"`

 * @returns the option value, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
getoption(option: string): LuaMultiReturn<[any | undefined, string | undefined]>;
/**
 * Retrieves information about the peer associated with a connected UDP object.
⚠ It makes no sense to call this method on unconnected objects.
 * @returns the IP address of the peer, or `nil` in case of error. & the peer port number, or the error message in case of error. & the socket family (`"inet"` or `"inet6"`), or `nil` in case of error.
 */
getpeername(): LuaMultiReturn<[string | undefined, number | string, string | undefined]>;
/**
 * Returns the local address information associated to the object.
⚠ UDP sockets are not bound to any address until the `setsockname` or the `sendto` method is called for the first time (in which case it is bound to an ephemeral port and the wild-card address).
 * @returns the local IP address, or `nil` in case of error. & the local port, or the error message in case of error. & the socket family (`"inet"` or `"inet6"`), or `nil` in case of error.
 */
getsockname(): LuaMultiReturn<[string | undefined, string, string | undefined]>;
/**
 * Receives a datagram from the UDP object. If the UDP object is connected, only datagrams coming from the peer are accepted. Otherwise, the returned datagram can come from any host.
 * @param size optional maximum size of the datagram to be retrieved. If there are more than size bytes available in the datagram, the excess bytes are discarded. If there are less then size bytes available in the current datagram, the available bytes are returned. If size is omitted, the maximum datagram size is used (which is currently limited by the implementation to 8192 bytes).
 * @returns the received datagram, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
receive(size?: number): LuaMultiReturn<[string | undefined, string | undefined]>;
/**
 * Sends a datagram to the UDP peer of a connected object.
⚠ In UDP, the send method never blocks and the only way it can fail is if the underlying transport layer refuses to send a message to the specified address (i.e. no interface accepts the address).
 * @param datagram a string with the datagram contents. The maximum datagram size for UDP is 64K minus IP layer overhead. However datagrams larger than the link layer packet size will be fragmented, which may deteriorate performance and/or reliability.
 * @returns the value `1` on success, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
send(datagram: string): LuaMultiReturn<[number | undefined, string | undefined]>;
/**
 * Sets options for the UDP object. Options are only needed by low-level or time-critical applications. You should only modify an option if you are sure you need it.
 * @param option the name of the option to set. The value is provided in the `value` parameter:

`"dontroute"`
Indicates that outgoing messages should bypass the standard routing facilities. Receives a boolean value;
`"broadcast"`
Requests permission to send broadcast datagrams on the socket. Receives a boolean value;
`"reuseaddr"`
Indicates that the rules used in validating addresses supplied in a `bind` call should allow reuse of local addresses. Receives a boolean value;
`"reuseport"`
Allows completely duplicate bindings by multiple processes if they all set `"reuseport"` before binding the port. Receives a boolean value;
`"ip-multicast-loop"`
Specifies whether or not a copy of an outgoing multicast datagram is delivered to the sending host as long as it is a member of the multicast group. Receives a boolean value;
`"ipv6-v6only"`
Specifies whether to restrict inet6 sockets to sending and receiving only IPv6 packets. Receive a boolean value;
`"ip-multicast-if"`
Sets the interface over which outgoing multicast datagrams are sent. Receives an IP address;
`"ip-multicast-ttl"`
Sets the Time To Live in the IP header for outgoing multicast datagrams. Receives a number;

`"ip-add-membership"`: Joins the multicast group specified. Receives a table with fields:

string `multiaddr` (IP address)
string `interface` (IP address)


"'ip-drop-membership"`
Leaves the multicast group specified. Receives a table with fields:


string `multiaddr` (IP address)
string `interface` (IP address)

 * @param value the value to set for the specified option.
 * @returns the value `1`, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
setoption(option: string, value?: any): LuaMultiReturn<[number | undefined, string | undefined]>;
/**
 * Changes the peer of a UDP object. This method turns an unconnected UDP object into a connected UDP object or vice versa.
For connected objects, outgoing datagrams will be sent to the specified peer, and datagrams received from other peers will be discarded by the OS. Connected UDP objects must use the `send` and `receive` methods instead of `sendto` and `receivefrom`.
⚠ Since the address of the peer does not have to be passed to and from the OS, the use of connected UDP objects is recommended when the same peer is used for several transmissions and can result in up to 30% performance gains.
 * @param address must be `"*"`. The peer association is removed and the object becomes an unconnected object again.
 * @returns the value `1` on success, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
setpeername(address: string): LuaMultiReturn<[number | undefined, string | undefined]>;
/**
 * Changes the timeout values for the object. By default, the `receive` and `receivefrom`  operations are blocking. That is, any call to the methods will block indefinitely, until data arrives. The `settimeout` function defines a limit on the amount of time the functions can block. When a timeout is set and the specified amount of time has elapsed, the affected methods give up and fail with an error code.
⚠ In UDP, the `send` and `sendto` methods never block (the datagram is just passed to the OS and the call returns immediately). Therefore, the `settimeout` method has no effect on them.
 * @param value the amount of time to wait, in seconds. The `nil` timeout value allows operations to block indefinitely. Negative timeout values have the same effect.
 * @returns the value `1`.
 */
settimeout(value?: number | undefined): number;
}
class master {
/**
 * Binds a master object to address and port on the local host.
 * @param address an IP address or a host name. If address is `"*"`, the system binds to all local interfaces using the `INADDR_ANY` constant.
 * @param port the port to commect to, in the range [0..64K). If port is 0, the system automatically chooses an ephemeral port.
 * @returns the value `1`, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
bind(address: string, port: number): LuaMultiReturn<[number | undefined, string | undefined]>;
/**
 * Closes the TCP object. The internal socket used by the object is closed and the local address to which the object was bound is made available to other applications. No further operations (except for further calls to the close method) are allowed on a closed socket.
⚠ It is important to close all used sockets once they are not needed, since, in many systems, each socket uses a file descriptor, which are limited system resources. Garbage-collected objects are automatically closed before destruction, though.
 * @returns the value `1`.
 */
close(): number;
/**
 * Attempts to connect a master object to a remote host, transforming it into a client object. Client objects support methods send, receive, getsockname, getpeername, settimeout, and close.
Note that the function `socket.connect` is available and is a shortcut for the creation of client sockets.
 * @param address an IP address or a host name. If address is `"*"`, the system binds to all local interfaces using the `INADDR_ANY` constant.
 * @param port the port to commect to, in the range [0..64K). If port is 0, the system automatically chooses an ephemeral port.
 * @returns the value `1`, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
connect(address: string, port: number): LuaMultiReturn<[number | undefined, string | undefined]>;
/**
 * Check the read buffer status.
⚠ This is an internal method, any use is unlikely to be portable.
 * @returns `true` if there is any data in the read buffer, `false` otherwise.
 */
dirty(): boolean;
/**
 * Returns the underlying socket descriptor or handle associated to the object.
⚠ This is an internal method, any use is unlikely to be portable.
 * @returns the descriptor or handle. In case the object has been closed, the return will be -1.
 */
getfd(): number;
/**
 * Returns the local address information associated to the object.
 * @returns the local IP address, or `nil` in case of error. & the local port, or the error message in case of error. & the socket family (`"inet"` or `"inet6"`), or `nil` in case of error.
 */
getsockname(): LuaMultiReturn<[string | undefined, string, string | undefined]>;
/**
 * Specifies the socket is willing to receive connections, transforming the object into a server object. Server objects support the `accept`, `getsockname`, `setoption`, `settimeout`, and `close` methods.
 * @param backlog the number of client connections that can be queued waiting for service. If the queue is full and another client attempts connection, the connection is refused.
 * @returns the value `1`, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
listen(backlog: number): LuaMultiReturn<[number | undefined, string | undefined]>;
/**
 * Sets the underling socket descriptor or handle associated to the object. The current one is simply replaced, not closed, and no other change to the object state is made
 * @param handle the descriptor or handle to set.
 */
setfd(handle: number): void;
/**
 * Changes the timeout values for the object. By default, all I/O operations are blocking. That is, any call to the methods `send`, `receive`, and `accept` will block indefinitely, until the operation completes. The `settimeout` method defines a limit on the amount of time the I/O methods can block. When a timeout is set and the specified amount of time has elapsed, the affected methods give up and fail with an error code.
There are two timeout modes and both can be used together for fine tuning.
⚠ Although timeout values have millisecond precision in LuaSocket, large blocks can cause I/O functions not to respect timeout values due to the time the library takes to transfer blocks to and from the OS and to and from the Lua interpreter. Also, function that accept host names and perform automatic name resolution might be blocked by the resolver for longer than the specified timeout value.
 * @param value the amount of time to wait, in seconds. The `nil` timeout value allows operations to block indefinitely. Negative timeout values have the same effect.
 * @param mode optional timeout mode to set:

`"b"`
block timeout. Specifies the upper limit on the amount of time LuaSocket can be blocked by the operating system while waiting for completion of any single I/O operation. This is the default mode;
`"t"`
total timeout. Specifies the upper limit on the amount of time LuaSocket can block a Lua script before returning from a call.

 * @returns the value `1`.
 */
settimeout(value?: number | undefined, mode?: string): number;
}
class server {
/**
 * Waits for a remote connection on the server object and returns a client object representing that connection.
⚠ Calling `socket.select` with a server object in the `recvt` parameter before a call to accept does not guarantee accept will return immediately. Use the `settimeout` method or accept might block until another client shows up.
 * @returns if a connection is successfully initiated, a client object is returned, or `nil` in case of error. & the error message, or `nil` if no error occurred. The error is `"timeout"` if a timeout condition is met.
 */
accept(): LuaMultiReturn<[unknown | undefined, string | undefined]>;
/**
 * Closes the TCP object. The internal socket used by the object is closed and the local address to which the object was bound is made available to other applications. No further operations (except for further calls to the close method) are allowed on a closed socket.
⚠ It is important to close all used sockets once they are not needed, since, in many systems, each socket uses a file descriptor, which are limited system resources. Garbage-collected objects are automatically closed before destruction, though.
 * @returns the value `1`.
 */
close(): number;
/**
 * Check the read buffer status.
⚠ This is an internal method, any use is unlikely to be portable.
 * @returns `true` if there is any data in the read buffer, `false` otherwise.
 */
dirty(): boolean;
/**
 * Returns the underlying socket descriptor or handle associated to the object.
⚠ This is an internal method, any use is unlikely to be portable.
 * @returns the descriptor or handle. In case the object has been closed, the return will be -1.
 */
getfd(): number;
/**
 * Gets options for the TCP object. See server:setoption for description of the option names and values.
 * @param option the name of the option to get:

`"keepalive"`
`"linger"`
`"reuseaddr"`
`"tcp-nodelay"`

 * @returns the option value, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
getoption(option: string): LuaMultiReturn<[any | undefined, string | undefined]>;
/**
 * Returns the local address information associated to the object.
 * @returns the local IP address, or `nil` in case of error. & the local port, or the error message in case of error. & the socket family (`"inet"` or `"inet6"`), or `nil` in case of error.
 */
getsockname(): LuaMultiReturn<[string | undefined, string, string | undefined]>;
/**
 * Sets the underling socket descriptor or handle associated to the object. The current one is simply replaced, not closed, and no other change to the object state is made
 * @param handle the descriptor or handle to set.
 */
setfd(handle: number): void;
/**
 * Sets options for the TCP object. Options are only needed by low-level or time-critical applications. You should only modify an option if you are sure you need it.
 * @param option the name of the option to set. The value is provided in the `value` parameter:

`"keepalive"`
Setting this option to `true` enables the periodic transmission of messages on a connected socket. Should the connected party fail to respond to these messages, the connection is considered broken and processes using the socket are notified;
`"linger"`
Controls the action taken when unsent data are queued on a socket and a close is performed. The value is a table with the following keys:


boolean `on`
number `timeout` (seconds)

If the 'on' field is set to true, the system will block the process on the close attempt until it is able to transmit the data or until `timeout` has passed. If 'on' is false and a close is issued, the system will process the close in a manner that allows the process to continue as quickly as possible. It is not advised to set this to anything other than zero;

`"reuseaddr"`
Setting this option indicates that the rules used in validating addresses supplied in a call to `bind` should allow reuse of local addresses;
`"tcp-nodelay"`
Setting this option to `true` disables the Nagle's algorithm for the connection;
`"ipv6-v6only"`
Setting this option to `true` restricts an inet6 socket to sending and receiving only IPv6 packets.

 * @param value the value to set for the specified option.
 * @returns the value `1`, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
setoption(option: string, value?: any): LuaMultiReturn<[number | undefined, string | undefined]>;
/**
 * Changes the timeout values for the object. By default, all I/O operations are blocking. That is, any call to the methods `send`, `receive`, and `accept` will block indefinitely, until the operation completes. The `settimeout` method defines a limit on the amount of time the I/O methods can block. When a timeout is set and the specified amount of time has elapsed, the affected methods give up and fail with an error code.
There are two timeout modes and both can be used together for fine tuning.
⚠ Although timeout values have millisecond precision in LuaSocket, large blocks can cause I/O functions not to respect timeout values due to the time the library takes to transfer blocks to and from the OS and to and from the Lua interpreter. Also, function that accept host names and perform automatic name resolution might be blocked by the resolver for longer than the specified timeout value.
 * @param value the amount of time to wait, in seconds. The `nil` timeout value allows operations to block indefinitely. Negative timeout values have the same effect.
 * @param mode optional timeout mode to set:

`"b"`
block timeout. Specifies the upper limit on the amount of time LuaSocket can be blocked by the operating system while waiting for completion of any single I/O operation. This is the default mode;
`"t"`
total timeout. Specifies the upper limit on the amount of time LuaSocket can block a Lua script before returning from a call.

 * @returns the value `1`.
 */
settimeout(value?: number | undefined, mode?: string): number;
}
class unconnected {
/**
 * Closes a UDP object. The internal socket used by the object is closed and the local address to which the object was bound is made available to other applications. No further operations (except for further calls to the close method) are allowed on a closed socket.
⚠ It is important to close all used sockets once they are not needed, since, in many systems, each socket uses a file descriptor, which are limited system resources. Garbage-collected objects are automatically closed before destruction, though.
 * @returns the value `1`.
 */
close(): number;
/**
 * Gets an option value from the UDP object. See unconnected:setoption for description of the option names and values.
 * @param option the name of the option to get:

`"dontroute"`
`"broadcast"`
`"reuseaddr"`
`"reuseport"`
`"ip-multicast-loop"`
`"ipv6-v6only"`
`"ip-multicast-if"`
`"ip-multicast-ttl"`
`"ip-add-membership"`
`"ip-drop-membership"`

 * @returns the option value, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
getoption(option: string): LuaMultiReturn<[any | undefined, string | undefined]>;
/**
 * Returns the local address information associated to the object.
⚠ UDP sockets are not bound to any address until the `setsockname` or the `sendto` method is called for the first time (in which case it is bound to an ephemeral port and the wild-card address).
 * @returns the local IP address, or `nil` in case of error. & the local port, or the error message in case of error. & the socket family (`"inet"` or `"inet6"`), or `nil` in case of error.
 */
getsockname(): LuaMultiReturn<[string | undefined, string, string | undefined]>;
/**
 * Receives a datagram from the UDP object. If the UDP object is connected, only datagrams coming from the peer are accepted. Otherwise, the returned datagram can come from any host.
 * @param size optional maximum size of the datagram to be retrieved. If there are more than size bytes available in the datagram, the excess bytes are discarded. If there are less then size bytes available in the current datagram, the available bytes are returned. If size is omitted, the maximum datagram size is used (which is currently limited by the implementation to 8192 bytes).
 * @returns the received datagram, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
receive(size?: number): LuaMultiReturn<[string | undefined, string | undefined]>;
/**
 * Works exactly as the receive method, except it returns the IP address and port as extra return values (and is therefore slightly less efficient).
 * @param size optional maximum size of the datagram to be retrieved.
 * @returns the received datagram, or `nil` in case of error. & the IP address, or the error message in case of error. & the port number, or `nil` in case of error.
 */
receivefrom(size?: number): LuaMultiReturn<[string | undefined, string, number | undefined]>;
/**
 * Sends a datagram to the specified IP address and port number.
⚠ In UDP, the send method never blocks and the only way it can fail is if the underlying transport layer refuses to send a message to the specified address (i.e. no interface accepts the address).
 * @param datagram a string with the datagram contents. The maximum datagram size for UDP is 64K minus IP layer overhead. However datagrams larger than the link layer packet size will be fragmented, which may deteriorate performance and/or reliability.
 * @param ip the IP address of the recipient. Host names are not allowed for performance reasons.
 * @param port the port number at the recipient.
 * @returns the value `1` on success, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
sendto(datagram: string, ip: string, port: number): LuaMultiReturn<[number | undefined, string | undefined]>;
/**
 * Sets options for the UDP object. Options are only needed by low-level or time-critical applications. You should only modify an option if you are sure you need it.
 * @param option the name of the option to set. The value is provided in the `value` parameter:

`"dontroute"`
Indicates that outgoing messages should bypass the standard routing facilities. Receives a boolean value;
`"broadcast"`
Requests permission to send broadcast datagrams on the socket. Receives a boolean value;
`"reuseaddr"`
Indicates that the rules used in validating addresses supplied in a `bind` call should allow reuse of local addresses. Receives a boolean value;
`"reuseport"`
Allows completely duplicate bindings by multiple processes if they all set `"reuseport"` before binding the port. Receives a boolean value;
`"ip-multicast-loop"`
Specifies whether or not a copy of an outgoing multicast datagram is delivered to the sending host as long as it is a member of the multicast group. Receives a boolean value;
`"ipv6-v6only"`
Specifies whether to restrict inet6 sockets to sending and receiving only IPv6 packets. Receive a boolean value;
`"ip-multicast-if"`
Sets the interface over which outgoing multicast datagrams are sent. Receives an IP address;
`"ip-multicast-ttl"`
Sets the Time To Live in the IP header for outgoing multicast datagrams. Receives a number;

`"ip-add-membership"`: Joins the multicast group specified. Receives a table with fields:

string `multiaddr` (IP address)
string `interface` (IP address)


"'ip-drop-membership"`
Leaves the multicast group specified. Receives a table with fields:


string `multiaddr` (IP address)
string `interface` (IP address)

 * @param value the value to set for the specified option.
 * @returns the value `1`, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
setoption(option: string, value?: any): LuaMultiReturn<[number | undefined, string | undefined]>;
/**
 * Changes the peer of a UDP object. This method turns an unconnected UDP object into a connected UDP object or vice versa.
For connected objects, outgoing datagrams will be sent to the specified peer, and datagrams received from other peers will be discarded by the OS. Connected UDP objects must use the `send` and `receive` methods instead of `sendto` and `receivefrom`.
⚠ Since the address of the peer does not have to be passed to and from the OS, the use of connected UDP objects is recommended when the same peer is used for several transmissions and can result in up to 30% performance gains.
 * @param address an IP address or a host name.
 * @param port the port number.
 * @returns the value `1` on success, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
setpeername(address: string, port: number): LuaMultiReturn<[number | undefined, string | undefined]>;
/**
 * Binds the UDP object to a local address.
⚠ This method can only be called before any datagram is sent through the UDP object, and only once. Otherwise, the system automatically binds the object to all local interfaces and chooses an ephemeral port as soon as the first datagram is sent. After the local address is set, either automatically by the system or explicitly by `setsockname`, it cannot be changed.
 * @param address an IP address or a host name. If address is "*" the system binds to all local interfaces using the constant `INADDR_ANY`.
 * @param port the port number. If port is 0, the system chooses an ephemeral port.
 * @returns the value `1` on success, or `nil` in case of error. & the error message, or `nil` if no error occurred.
 */
setsockname(address: string, port: number): LuaMultiReturn<[number | undefined, string | undefined]>;
/**
 * Changes the timeout values for the object. By default, the `receive` and `receivefrom`  operations are blocking. That is, any call to the methods will block indefinitely, until data arrives. The `settimeout` function defines a limit on the amount of time the functions can block. When a timeout is set and the specified amount of time has elapsed, the affected methods give up and fail with an error code.
⚠ In UDP, the `send` and `sendto` methods never block (the datagram is just passed to the OS and the call returns immediately). Therefore, the `settimeout` method has no effect on them.
 * @param value the amount of time to wait, in seconds. The `nil` timeout value allows operations to block indefinitely. Negative timeout values have the same effect.
 * @returns the value `1`.
 */
settimeout(value?: number | undefined): number;
}
}declare namespace socket {
export type TCP = client & master & server;
export type TCPOptions = | 'ipv6-v6only'
		| 'keepalive'
		| 'linger'
		| 'reuseaddr'
		| 'tcp-nodelay';
export type TCPReceiveError = 'closed' | 'timeout';
export type TCPReceivePattern = number | '*a' | '*l';
export type TCPShutdownMode = 'both' | 'receive' | 'send';
export type TCPTimeoutMode = 'b' | 't';
export type UDP = connected & unconnected;
export type UDPOptions = | 'broadcast'
		| 'dontroute'
		| 'ip-add-membership'
		| 'ip-drop-membership'
		| 'ip-multicast-if'
		| 'ip-multicast-loop'
		| 'ip-multicast-ttl'
		| 'ipv6-v6only'
		| 'reuseaddr'
		| 'reuseport';
}

declare namespace sound {
/**
 * Get mixer group gain
 * @param group group name
 * @returns gain in [0 1] range ([-60dB.. 0dB])
 * @example Get the mixer group gain for the "soundfx" and convert to dB:
```lua
local gain = sound.get_group_gain("soundfx")
local gain_db = 60 * gain
```
 */
export function get_group_gain(group: string | hash): number;
/**
 * Get a mixer group name as a string.
⚠ This function is to be used for debugging and
development tooling only. The function does a reverse hash lookup, which does not
return a proper string value when the game is built in release mode.
 * @param group group name
 * @returns group name
 * @example Get the mixer group string names so we can show them as labels on a dev mixer overlay:
```lua
local groups = sound.get_groups()
for _,group in ipairs(groups) do
    local name = sound.get_group_name(group)
    msg.post("/mixer_overlay#gui", "set_mixer_label", { group = group, label = name})
end
```
 */
export function get_group_name(group: string | hash): string;
/**
 * Get a table of all mixer group names (hashes).
 * @returns table of mixer group names
 * @example Get the mixer groups, set all gains to 0 except for "master" and "soundfx"
where gain is set to 1:
```lua
local groups = sound.get_groups()
for _,group in ipairs(groups) do
    if group == hash("master") or group == hash("soundfx") then
        sound.set_group_gain(group, 1)
    else
        sound.set_group_gain(group, 0)
    end
end
```
 */
export function get_groups(): hash[];
/**
 * Get peak value from mixer group.
⚠ Note that gain is in linear scale, between 0 and 1.
To get the dB value from the gain, use the formula `20 * log(gain)`.
Inversely, to find the linear value from a dB value, use the formula
`10db/20`.
Also note that the returned value might be an approximation and in particular
the effective window might be larger than specified.
 * @param group group name
 * @param window window length in seconds
 * @returns peak value for left channel & peak value for right channel
 * @example Get the peak gain from the "master" group and convert to dB for displaying:
```lua
local left_p, right_p = sound.get_peak("master", 0.1)
left_p_db = 20 * log(left_p)
right_p_db = 20 * log(right_p)
```
 */
export function get_peak(group: string | hash, window: number): LuaMultiReturn<[number, number]>;
/**
 * Get RMS (Root Mean Square) value from mixer group. This value is the
square root of the mean (average) value of the squared function of
the instantaneous values.
For instance: for a sinewave signal with a peak gain of -1.94 dB (0.8 linear),
the RMS is `0.8 × 1/sqrt(2)` which is about 0.566.
⚠ Note the returned value might be an approximation and in particular
the effective window might be larger than specified.
 * @param group group name
 * @param window window length in seconds
 * @returns RMS value for left channel & RMS value for right channel
 * @example Get the RMS from the "master" group where a mono -1.94 dB sinewave is playing:
```lua
local rms = sound.get_rms("master", 0.1) -- throw away right channel.
print(rms) --> 0.56555819511414
```
 */
export function get_rms(group: string | hash, window: number): LuaMultiReturn<[number, number]>;
/**
 * Checks if background music is playing, e.g. from iTunes.
🍎🪟🐧🌎 On non mobile platforms,
this function always return `false`.
⚠🤖 On Android you can only get a correct reading
of this state if your game is not playing any sounds itself. This is a limitation
in the Android SDK. If your game is playing any sounds, even with a gain of zero, this
function will return `false`.
The best time to call this function is:

In the `init` function of your main collection script before any sounds are triggered
In a window listener callback when the window.WINDOW_EVENT_FOCUS_GAINED event is received

Both those times will give you a correct reading of the state even when your application is
swapped out and in while playing sounds and it works equally well on Android and iOS.
 * @returns `true` if music is playing, otherwise `false`.
 * @example If music is playing, mute "master":
```lua
if sound.is_music_playing() then
    -- mute "master"
    sound.set_group_gain("master", 0)
end
```
 */
export function is_music_playing(): boolean;
/**
 * Checks if a phone call is active. If there is an active phone call all
other sounds will be muted until the phone call is finished.
🍎🪟🐧🌎 On non mobile platforms,
this function always return `false`.
 * @returns `true` if there is an active phone call, `false` otherwise.
 * @example Test if a phone call is on-going:
```lua
if sound.is_phone_call_active() then
    -- do something sensible.
end
```
 */
export function is_phone_call_active(): boolean;
export namespace parameter_properties {
/**
 * Playback identifier returned by sound.play. If omitted, all voices and the component defaults are updated.
 */
export let play_id_: number;
}/**
 * Pause all active voices
 * @param url the sound that should pause
 * @param pause true if the sound should pause
 * @example Assuming the script belongs to an instance with a sound-component with id "sound", this will make the component pause all playing voices:
```lua
sound.pause("#sound", true)
```
 */
export function pause(url: string | hash | url, pause: boolean): void;
/**
 * Make the sound component play its sound. Multiple voices are supported. The limit is set to 32 voices per sound component.
⚠ A sound will continue to play even if the game object the sound component belonged to is deleted. You can call `sound.stop()` to stop the sound.
 * @param url the sound that should play
 * @param play_properties optional playback properties
 * @param complete_function function to call when the sound has finished playing or stopped manually via sound.stop.

`self`
script_instance The current script instance.
`message_id`
hash The name of the completion message, which can be either `"sound_done"` if the sound has finished playing, or `"sound_stopped"` if it was stopped manually.
`message`
sound.play_completion Information about the completed or stopped playback.
`sender`
url The invoker of the callback: the sound component.

 * @returns The identifier for the sound voice
 * @example Assuming the script belongs to an instance with a sound-component with id "sound", this will make the component play its sound after 1 second:
```lua
sound.play("#sound", { delay = 1, gain = 0.9, pan = -1.0 } )
```

Using the callback argument, you can chain several sounds together:
```lua
local function sound_done(self, message_id, message, sender)
  -- play 'boom' sound fx when the countdown has completed
  if message_id == hash("sound_done") and message.play_id == self.countdown_id then
    sound.play("#boom", nil, sound_done)
  end
end

function init(self)
  self.countdown_id = sound.play("#countdown", nil, sound_done)
end
```
 */
export function play(url: string | hash | url, play_properties?: { delay?: number; gain?: number; pan?: number; speed?: number; start_time?: number; start_frame?: number }, complete_function?: (this: any, message_id: hash, message: { play_id: number }, sender: url,) => void): number;
export namespace play_completion {
/**
 * The sequential play identifier for the playback.
 */
export let play_id: number;
}export namespace play_properties {
/**
 * Delay in seconds before playback starts. The default is 0.
 */
export let delay_: number;
/**
 * Gain from 0 to 1. The default is 1; this combines with the group and master gains.
 */
export let gain_: number;
/**
 * Pan from -1 to 1. The default is 0; this is added to the component pan.
 */
export let pan_: number;
/**
 * Playback speed from 0 to 50. The default is 1; this is multiplied by the component speed.
 */
export let speed_: number;
/**
 * Playback offset in frames or samples. Takes precedence over `start_time`.
 */
export let start_frame_: number;
/**
 * Playback offset in seconds. Mutually exclusive with `start_frame`.
 */
export let start_time_: number;
}/**
 * Set gain on all voices of a sound, or just the voice identified by `play_id`.
Without `play_id`, this also updates the component gain used for future playback.
With `play_id`, other voices and the component gain are unchanged. Delayed and paused
voices can be updated. If the voice no longer exists, this call has no effect.
The gain is multiplied by the gain in the sound resource.
 * @param url the sound to set the gain of
 * @param gain sound gain between 0 and 1 [-60dB .. 0dB]. The final gain of the sound will be a combination of this gain, the group gain and the master gain.
 * @param properties optional playback to update
 * @example Assuming the script belongs to an instance with a sound-component with id "sound", this will set the gain to 0.9
```lua
sound.set_gain("#sound", 0.9)
local id = sound.play("#sound")
sound.set_gain("#sound", 0.4, { play_id = id })
```
 */
export function set_gain(url: string | hash | url, gain?: number, properties?: any): void;
/**
 * Set mixer group gain
 * @param group group name
 * @param gain gain in range [0..1] mapped to [0 .. -60dB]
 * @example Set mixer group gain on the "soundfx" group to 50% (-30dB):
```lua
sound.set_group_gain("soundfx", 0.5)
```
 */
export function set_group_gain(group: string | hash, gain: number): void;
/**
 * Set panning on all voices of a sound, or just the voice identified by `play_id`.
Without `play_id`, this also updates the component pan used for future playback.
With `play_id`, other voices and the component pan are unchanged. Delayed and paused
voices can be updated. If the voice no longer exists, this call has no effect.
The pan is added to the pan in the sound resource.
The valid range is from -1.0 to 1.0, representing -45 degrees left, to +45 degrees right.
 * @param url the sound to set the panning value to
 * @param pan sound panning between -1.0 and 1.0
 * @param properties optional playback to update
 * @example Assuming the script belongs to an instance with a sound-component with id "sound", this will set the pan to 0.5
```lua
sound.set_pan("#sound", 0.5) -- pan to the right
local id = sound.play("#sound")
sound.set_pan("#sound", -0.5, { play_id = id }) -- pan this voice to the left
```
 */
export function set_pan(url: string | hash | url, pan?: number, properties?: any): void;
/**
 * Stop playing all active voices or just one voice if `play_id` provided
 * @param url the sound component that should stop
 * @param stop_properties optional playback to stop
 * @example Assuming the script belongs to an instance with a sound-component with id "sound", this will make the component stop all playing voices:
```lua
sound.stop("#sound")
local id = sound.play("#sound")
sound.stop("#sound", {play_id = id})
```
 */
export function stop(url: string | hash | url, stop_properties?: { play_id: ReturnType<typeof play> }): void;
export namespace stop_properties {
/**
 * Sequential playback identifier returned by sound.play.
 */
export let play_id: number;
}}

declare namespace sprite {
/**
 * Play an animation on a sprite component from its tile set
An optional completion callback function can be provided that will be called when
the animation has completed playing. If no function is provided,
a animation_done message is sent to the script that started the animation.
 * @param url the sprite that should play the animation
 * @param id hashed id of the animation to play
 * @param complete_function function to call when the animation has completed.

`self`
script_instance The current script instance.
`message_id`
hash The name of the completion message, `"animation_done"`.
`message`
message.sprite.animation_done Information about the completion.
`sender`
url The invoker of the callback: the sprite component.

 * @param play_properties optional playback properties
 * @example The following examples assumes that the model has id "sprite".
How to play the "jump" animation followed by the "run" animation:
```lua
local function anim_done(self, message_id, message, sender)
  if message_id == hash("animation_done") then
    if message.id == hash("jump") then
      -- jump animation done, chain with "run"
      sprite.play_flipbook(url, "run")
    end
  end
end
```

```lua
function init(self)
  local url = msg.url("#sprite")
  sprite.play_flipbook(url, "jump", anim_done)
end
```
 */
export function play_flipbook(url: string | hash | url, id: string | hash, complete_function?: (this: any, message_id: hash, message: { current_tile: number; id: hash }, sender: url,) => void, play_properties?: { offset?: number; playback_rate?: number }): void;
export namespace play_properties {
/**
 * Normalized initial animation cursor.
 */
export let offset_: number;
/**
 * Positive animation playback rate.
 */
export let playback_rate_: number;
}/**
 * Resets a shader constant for a sprite component.
The constant must be defined in the material assigned to the sprite.
Resetting a constant through this function implies that the value defined in the material will be used.
Which sprite to reset a constant for is identified by the URL.
 * @param url the sprite that should have a constant reset
 * @param constant name of the constant
 * @example The following examples assumes that the sprite has id "sprite" and that the default-material in builtins is used, which defines the constant "tint".
If you assign a custom material to the sprite, you can reset the constants defined there in the same manner.
How to reset the tinting of a sprite:
```lua
function init(self)
  sprite.reset_constant("#sprite", "tint")
end
```
 */
export function reset_constant(url: string | hash | url, constant: string | hash): void;
/**
 * Sets horizontal flipping of the provided sprite's animations.
The sprite is identified by its URL.
If the currently playing animation is flipped by default, flipping it again will make it appear like the original texture.
The sprite is flipped around the pivot of its image, which gives the same result as a negative x scale.
 * @param url the sprite that should flip its animations
 * @param flip `true` if the sprite should flip its animations, `false` if not
 * @example How to flip a sprite so it faces the horizontal movement:
```lua
function update(self, dt)
  -- calculate self.velocity somehow
  sprite.set_hflip("#sprite", self.velocity.x < 0)
end
```

It is assumed that the sprite component has id "sprite" and that the original animations faces right.
 */
export function set_hflip(url: string | hash | url, flip: boolean): void;
/**
 * Sets vertical flipping of the provided sprite's animations.
The sprite is identified by its URL.
If the currently playing animation is flipped by default, flipping it again will make it appear like the original texture.
The sprite is flipped around the pivot of its image, which gives the same result as a negative y scale.
 * @param url the sprite that should flip its animations
 * @param flip `true` if the sprite should flip its animations, `false` if not
 * @example How to flip a sprite in a game which negates gravity as a game mechanic:
```lua
function update(self, dt)
  -- calculate self.up_side_down somehow, then:
  sprite.set_vflip("#sprite", self.up_side_down)
end
```

It is assumed that the sprite component has id "sprite" and that the original animations are up-right.
 */
export function set_vflip(url: string | hash | url, flip: boolean): void;
}

declare namespace sys {
export namespace NETWORK {
/**
 * Connected through Wi-Fi or another non-cellular network.
 */
export const NETWORK_CONNECTED: unknown;
/**
 * Connected through a cellular network.
 */
export const NETWORK_CONNECTED_CELLULAR: unknown;
/**
 * No network connection was found.
 */
export const NETWORK_DISCONNECTED: unknown;
}export namespace REQUEST_STATUS {
/**
 * An I/O error occurred.
 */
export const REQUEST_STATUS_ERROR_IO_ERROR: unknown;
/**
 * The requested resource was not found.
 */
export const REQUEST_STATUS_ERROR_NOT_FOUND: unknown;
/**
 * The request completed successfully.
 */
export const REQUEST_STATUS_FINISHED: unknown;
}export namespace application_info {
/**
 * Whether the queried application is installed.
 */
export let installed: boolean;
}/**
 * This function will raise a Lua error if an error occurs while deserializing the buffer.
 * @param buffer buffer to deserialize from
 * @example Deserialize a lua table that was previously serialized:
```lua
local buffer = sys.serialize(my_table)
local table = sys.deserialize(buffer)
```
 */
export function deserialize(buffer: string): unknown;
export namespace engine_info {
/**
 * Whether this is a debug engine build.
 */
export let is_debug: boolean;
/**
 * Defold engine version.
 */
export let version: string;
/**
 * Engine build SHA-1.
 */
export let version_sha1: string;
}/**
 * Check if a path exists
Good for checking if a file exists before loading a large file
 * @param path path to check
 * @returns `true` if the path exists, `false` otherwise
 * @example Load data but return nil if path didn't exist
```lua
if not sys.exists(path) then
    return nil
end
return sys.load(path) -- returns {} if it failed
```
 */
export function exists(path: string): boolean;
/**
 * Terminates the game application and reports the specified `code` to the OS.
 * @param code exit code to report to the OS, 0 means clean exit
 * @example This examples demonstrates how to exit the application when some kind of quit messages is received (maybe from gui or similar):
```lua
function on_message(self, message_id, message, sender)
    if message_id == hash("quit") then
        sys.exit(0)
    end
end
```
 */
export function exit(code: number): void;
/**
 * Returns a table with application information for the requested app.
 On iOS, the `app_string` is an url scheme for the app that is queried. Your
game needs to list the schemes that are queried in an `LSApplicationQueriesSchemes` array
in a custom "Info.plist".
🤖 On Android, the `app_string` is the package identifier for the app.
 * @param app_string platform specific string with application package or query, see above for details.
 * @example Check if twitter is installed:
```lua
sysinfo = sys.get_sys_info()
twitter = {}

if sysinfo.system_name == "Android" then
  twitter = sys.get_application_info("com.twitter.android")
elseif sysinfo.system_name == "iPhone OS" then
  twitter = sys.get_application_info("twitter:")
end

if twitter.installed then
  -- twitter is installed!
end
```

 Info.plist for the iOS app needs to list the schemes that are queried:
```lua
...
<key>LSApplicationQueriesSchemes</key>
 <array>
   <string>twitter</string>
 </array>
...
```
 */
export function get_application_info(app_string: string): {installed: boolean};
/**
 * The path from which the application is run.
This function will raise a Lua error if unable to get the application support path.
 * @returns path to application executable
 * @example Find a path where we can store data (the example path is on the macOS platform):
```lua
-- macOS: /Applications/my_game.app
local application_path = sys.get_application_path()
print(application_path) --> /Applications/my_game.app

-- Windows: C:\Program Files\my_game\my_game.exe
print(application_path) --> C:\Program Files\my_game

-- Linux: /home/foobar/my_game/my_game
print(application_path) --> /home/foobar/my_game

-- Android package name: com.foobar.my_game
print(application_path) --> /data/user/0/com.foobar.my_game

-- iOS: my_game.app
print(application_path) --> /var/containers/Bundle/Applications/123456AB-78CD-90DE-12345678ABCD/my_game.app

-- HTML5: http://www.foobar.com/my_game/
print(application_path) --> http://www.foobar.com/my_game
```
 */
export function get_application_path(): string;
/**
 * Get boolean config value from the game.project configuration file with optional default value
 * @param key key to get value for. The syntax is SECTION.KEY
 * @param default_value (optional) default value to return if the value does not exist
 * @returns config value as a boolean. default_value if the config key does not exist. false if no default value was supplied.
 * @example Get user config value
```lua
local vsync = sys.get_config_boolean("display.vsync", false)
```
 */
export function get_config_boolean(key: string, default_value?: boolean): boolean;
/**
 * Get integer config value from the game.project configuration file with optional default value
 * @param key key to get value for. The syntax is SECTION.KEY
 * @param default_value (optional) default value to return if the value does not exist
 * @returns config value as an integer. default_value if the config key does not exist. 0 if no default value was supplied.
 * @example Get user config value
```lua
local speed = sys.get_config_int("my_game.speed", 20) -- with default value
```

```lua
local testmode = sys.get_config_int("my_game.testmode") -- without default value
if testmode ~= nil then
    -- do stuff
end
```
 */
export function get_config_int(key: string, default_value?: number): number;
/**
 * Get number config value from the game.project configuration file with optional default value
 * @param key key to get value for. The syntax is SECTION.KEY
 * @param default_value (optional) default value to return if the value does not exist
 * @returns config value as an number. default_value if the config key does not exist. 0 if no default value was supplied.
 * @example Get user config value
```lua
local speed = sys.get_config_number("my_game.speed", 20.0)
```
 */
export function get_config_number(key: string, default_value?: number): number;
/**
 * Get string config value from the game.project configuration file with optional default value
 * @param key key to get value for. The syntax is SECTION.KEY
 * @param default_value (optional) default value to return if the value does not exist
 * @returns config value as a string. default_value if the config key does not exist. nil if no default value was supplied.
 * @example Get user config value
```lua
local text = sys.get_config_string("my_game.text", "default text")
```

Start the engine with a bootstrap config override and add a custom config value
```lua
$ dmengine --config=bootstrap.main_collection=/mytest.collectionc --config=mygame.testmode=1
```

Read the custom config value from the command line
```lua
local testmode = sys.get_config_int("mygame.testmode")
```
 */
export function get_config_string(key: string, default_value?: string): string | undefined;
/**
 *  🤖 Returns the current network connectivity status
on mobile platforms.
On desktop, this function always return `sys.NETWORK_CONNECTED`.
 * @returns network connectivity status
 * @example Check if we are connected through a cellular connection
```lua
if (sys.NETWORK_CONNECTED_CELLULAR == sys.get_connectivity()) then
  print("Connected via cellular, avoid downloading big files!")
end
```
 */
export function get_connectivity(): unknown;
/**
 * Returns a table with engine information.
 * @returns table with engine information
 * @example How to retrieve engine information:
```lua
-- Update version text label so our testers know what version we're running
local engine_info = sys.get_engine_info()
local version_str = "Defold " .. engine_info.version .. "\n" .. engine_info.version_sha1
gui.set_text(gui.get_node("version"), version_str)
```
 */
export function get_engine_info(): {version: string, version_sha1: string, is_debug: boolean};
/**
 * Create a path to the host device for unit testing
Useful for saving logs etc during development
 * @param filename file to read from
 * @returns the path prefixed with the proper host mount
 * @example Save data on the host
```lua
local host_path = sys.get_host_path("logs/test.txt")
sys.save(host_path, mytable)
```

Load data from the host
```lua
local host_path = sys.get_host_path("logs/test.txt")
local table = sys.load(host_path)
```
 */
export function get_host_path(filename: string): string;
/**
 * Returns an array of tables with information on network interfaces.
 * @example How to get the IP address of interface "en0":
```lua
ifaddrs = sys.get_ifaddrs()
for _,interface in ipairs(ifaddrs) do
  if interface.name == "en0" then
    local ip = interface.address
  end
end
```
 */
export function get_ifaddrs(): { name: string, address: string | undefined, mac: string | undefined, up: boolean, running: boolean }[];
/**
 * The save-file path is operating system specific and is typically located under the user's home directory.
This function will raise a Lua error if unable to get the save file path.
 * @param application_id user defined id of the application, which helps define the location of the save-file
 * @param file_name file-name to get path for
 * @returns path to save-file
 * @example Find a path where we can store data:
```lua
local my_file_path = sys.get_save_file("my_game", "my_file")
-- macOS: /Users/foobar/Library/Application Support/my_game/my_file
print(my_file_path) --> /Users/foobar/Library/Application Support/my_game/my_file

-- Windows: C:\Users\foobar\AppData\Roaming\my_game\my_file
print(my_file_path) --> C:\Users\foobar\AppData\Roaming\my_game\my_file

-- Linux: $XDG_DATA_HOME/my_game/my_file or /home/foobar/.my_game/my_file
-- Linux: Defaults to /home/foobar/.local/share/my_game/my_file if neither exist.
print(my_file_path) --> /home/foobar/.local/share/my_game/my_file

-- Android package name: com.foobar.packagename
print(my_file_path) --> /data/data/0/com.foobar.packagename/files/my_file

-- iOS: my_game.app
print(my_file_path) --> /var/mobile/Containers/Data/Application/123456AB-78CD-90DE-12345678ABCD/my_game/my_file

-- HTML5 path inside the IndexedDB: /data/.my_game/my_file or /.my_game/my_file
print(my_file_path) --> /data/.my_game/my_file
```
 */
export function get_save_file(application_id: string, file_name: string): string;
/**
 * Returns a table with system information.
 * @param options optional system-information options
 * @returns table with system information
 * @example How to get system information:
```lua
local info = sys.get_sys_info()
if info.system_name == "HTML5" then
  -- We are running in a browser.
end
```
 */
export function get_sys_info(options?: { ignore_secure: boolean }): {device_model?: string, manufacturer?: string, system_name: string, system_version: string, api_version: string, language: string, device_language: string, territory: string, gmt_offset: number, device_ident?: string, user_agent?: string};
export namespace interface_info {
/**
 * IP address, when available.
 */
export let address_: string;
/**
 * Hardware MAC address, when available.
 */
export let mac_: string;
/**
 * Interface name.
 */
export let name: string;
/**
 * Whether the interface is running.
 */
export let running: boolean;
/**
 * Whether the interface can transmit and receive data.
 */
export let up: boolean;
}/**
 * If the file exists, it must have been created by `sys.save` to be loaded.
This function will raise a Lua error if an error occurs while loading the file.
 * @param filename file to read from
 * @example Load data that was previously saved, e.g. an earlier game session:
```lua
local my_file_path = sys.get_save_file("my_game", "my_file")
local my_table = sys.load(my_file_path)
if not next(my_table) then
  -- empty table
end
```
 */
export function load(filename: string): unknown;
/**
 * The sys.load_buffer function will first try to load the resource
from any of the mounted resource locations and return the data if
any matching entries found. If not, the path will be tried
as is from the primary disk on the device.
In order for the engine to include custom resources in the build process, you need
to specify them in the "custom_resources" key in your "game.project" settings file.
You can specify single resource files or directories. If a directory is included
in the resource list, all files and directories in that directory is recursively
included:
For example "main/data/,assets/level_data.json".
 * @param path the path to load the buffer from
 * @returns the buffer with data
 * @example Load binary data from a custom project resource:
```lua
local my_buffer = sys.load_buffer("/assets/my_level_data.bin")
local data_str = buffer.get_bytes(my_buffer, "data")
local has_my_header = string.sub(data_str,1,6) == "D3F0LD"
```

Load binary data from non-custom resource files on disk:
```lua
local asset_1 = sys.load_buffer("folder_next_to_binary/my_level_asset.txt")
local asset_2 = sys.load_buffer("/my/absolute/path")
```
 */
export function load_buffer(path: string): unknown;
/**
 * The sys.load_buffer function will first try to load the resource
from any of the mounted resource locations and return the data if
any matching entries found. If not, the path will be tried
as is from the primary disk on the device.
In order for the engine to include custom resources in the build process, you need
to specify them in the "custom_resources" key in your "game.project" settings file.
You can specify single resource files or directories. If a directory is included
in the resource list, all files and directories in that directory is recursively
included:
For example "main/data/,assets/level_data.json".
Note that issuing multiple requests of the same resource will yield
individual buffers per request. There is no implicit caching of the buffers
based on request path.
 * @param path the path to load the buffer from
 * @param status_callback callback invoked when the request completes or fails
 * @returns a handle to the request
 * @example Load binary data from a custom project resource and update a texture resource:
```lua
function my_callback(self, request_id, result)
  if result.status == sys.REQUEST_STATUS_FINISHED then
     resource.set_texture("/my_texture", { ... }, result.buffer)
  end
end

local my_request = sys.load_buffer_async("/assets/my_level_data.bin", my_callback)
```

Load binary data from non-custom resource files on disk:
```lua
function my_callback(self, request_id, result)
  if result.status ~= sys.REQUEST_STATUS_FINISHED then
    -- uh oh! File could not be found, do something graceful
  elseif request_id == self.first_request then
    -- result.buffer contains data from my_level_asset.bin
  elseif request_id == self.second_request then
    -- result.buffer contains data from 'my_level.bin'
  end
end

function init(self)
  self.first_request = sys.load_buffer_async("folder_next_to_binary/my_level_asset.bin", my_callback)
  self.second_request = sys.load_buffer_async("/some_absolute_path/my_level.bin", my_callback)
end
```
 */
export function load_buffer_async(path: string, status_callback: (this: any, request_id: number, result: { status: number; buffer: buffer | undefined },) => void): number;
export namespace load_buffer_result {
/**
 * Loaded payload for a successful request.
 */
export let buffer_: unknown;
/**
 * Request status.
 */
export let status: unknown;
}/**
 * Loads a custom resource. Specify the full filename of the resource that you want
to load. When loaded, the file data is returned as a string.
If loading fails, the function returns `nil` plus the error message.
In order for the engine to include custom resources in the build process, you need
to specify them in the "custom_resources" key in your "game.project" settings file.
You can specify single resource files or directories. If a directory is included
in the resource list, all files and directories in that directory is recursively
included:
For example "main/data/,assets/level_data.json".
 * @param filename resource to load, full path
 * @example ```lua
-- Load level data into a string
local data, error = sys.load_resource("/assets/level_data.json")
-- Decode json string to a Lua table
if data then
  local data_table = json.decode(data)
  pprint(data_table)
else
  print(error)
end
```
 */
export function load_resource(filename: string): LuaMultiReturn<[string | undefined, string | undefined]>;
/**
 * Open URL in default application, typically a browser
 * @param url url to open
 * @param attributes optional URL opening attributes
 * @returns a boolean indicating if the url could be opened or not
 * @example Open an URL:
```lua
local success = sys.open_url("http://www.defold.com", {target = "_blank"})
if not success then
  -- could not open the url...
end
```
 */
export function open_url(url: string, attributes?: { target?: string }): boolean;
export namespace open_url_attributes {
/**
 * HTML5 browsing context: `_self`, `_blank`, `_parent`, `_top`, or a named window.
 */
export let target_: string;
}/**
 * Reboots the game engine with a specified set of arguments.
Arguments will be translated into command line arguments. Calling reboot
function is equivalent to starting the engine with the same arguments.
On startup the engine reads configuration from "game.project" in the
project root.
 * @param arg1 argument 1
 * @param arg2 argument 2
 * @param arg3 argument 3
 * @param arg4 argument 4
 * @param arg5 argument 5
 * @param arg6 argument 6
 * @param arg7 argument 7
 * @param arg8 argument 8
 * @example How to reboot engine with a specific bootstrap collection.
```lua
local arg1 = '--config=bootstrap.main_collection=/my.collectionc'
local arg2 = 'build/game.projectc'
sys.reboot(arg1, arg2)
```
 */
export function reboot(arg1?: string, arg2?: string, arg3?: string, arg4?: string, arg5?: string, arg6?: string, arg7?: string, arg8?: string): void;
/**
 * The table can later be loaded by `sys.load`.
Use `sys.get_save_file` to obtain a valid location for the file.
Internally, this function uses a workspace buffer sized output file sized 512kb.
This size reflects the output file size which must not exceed this limit.
Additionally, the total number of rows that any one table may contain is limited to 65536
(i.e. a 16 bit range). When tables are used to represent arrays, the values of
keys are permitted to fall within a 32 bit range, supporting sparse arrays, however
the limit on the total number of rows remains in effect.
This function will raise a Lua error if an error occurs while saving the table.
 * @param filename file to write to
 * @param table lua table to save
 * @example Save data:
```lua
local my_table = {}
table.insert(my_table, "my_value")
local my_file_path = sys.get_save_file("my_game", "my_file")
sys.save(my_file_path, my_table)
```
 */
export function save(filename: string, table: any): void;
/**
 * The buffer can later deserialized by `sys.deserialize`.
This function has all the same limitations as `sys.save`.
This function will raise a Lua error if an error occurs while serializing the table.
 * @param table lua table to serialize
 * @returns serialized data buffer
 * @example Serialize table:
```lua
local my_table = {}
table.insert(my_table, "my_value")
local buffer = sys.serialize(my_table)
```
 */
export function serialize(table: any): string;
/**
 * Sets the host that is used to check for network connectivity against.
 * @param host hostname to check against
 * @example ```lua
sys.set_connectivity_host("www.google.com")
```
 */
export function set_connectivity_host(host: string): void;
/**
 * Enables engine throttling.
 * @param enable true if throttling should be enabled
 * @param cooldown the time period to do update + render for (seconds)
 * @example Disable throttling
```lua
sys.set_engine_throttle(false)
```

Enable throttling
```lua
sys.set_engine_throttle(true, 1.5)
```
 */
export function set_engine_throttle(enable: boolean, cooldown: number): void;
/**
 * Set the Lua error handler function.
The error handler is a function which is called whenever a lua runtime error occurs.
 * @param error_handler the function to be called on error

`source`
string The runtime context of the error. Currently, this is always `"lua"`.
`message`
string The source file, line number and error message.
`traceback`
string The stack traceback.

 * @example Install error handler that just prints the errors
```lua
local function my_error_handler(source, message, traceback)
  print(source)    --> lua
  print(message)   --> main/my.script:10: attempt to perform arithmetic on a string value
  print(traceback) --> stack traceback:
                   -->         main/test.script:10: in function 'boom'
                   -->         main/test.script:15: in function <main/my.script:13>
end

local function boom()
  return 10 + "string"
end

function init(self)
  sys.set_error_handler(my_error_handler)
  boom()
end
```
 */
export function set_error_handler(error_handler: (source: string, message: string, traceback: string,) => void): void;
/**
 * Disables rendering
 * @param enable true if throttling should be enabled
 * @example Disable rendering
```lua
sys.set_render_enable(false)
```
 */
export function set_render_enable(enable: boolean): void;
/**
 * Set game update-frequency (frame cap). This option is equivalent to
`display.update_frequency` in the "game.project" settings but set at run-time.
On platforms where Defold owns the application loop, a positive value uses
timer pacing and requests a swap interval of 0 to avoid an additional vsync
wait where supported. Setting the frequency to 0 restores the requested swap
interval and uses variable-rate updates. Platform-owned loops, such as HTML5
and iOS, retain their platform scheduling and presentation behavior. There is
no guarantee that the frame cap will be achieved depending on platform and
hardware constraints.
With engine-side timer pacing, the update dt can be shortened or enlarged to
account for elapsed time; the frame cap does not guarantee a constant dt.
Elapsed time beyond max(engine.max_time_step, 1 / frequency) is discarded,
so accumulated dt can trail wall-clock time after hitches. An intentional
fixed interval longer than engine.max_time_step is allowed. This setting
is separate from the fixed_update() timestep.
 * @param frequency target frequency in hertz. 0 selects a variable
frame rate; negative values are treated as 0.
 * @example Setting the update frequency to 60 frames per second
```lua
sys.set_update_frequency(60)
```
 */
export function set_update_frequency(frequency: number): void;
/**
 * Request a presentation interval relative to vertical blanks (v-blank).
0 requests disabling vsync and 1 requests presenting every refresh (the default).
OpenGL may support larger intervals, such as 2 for every other refresh.
Vulkan and Metal treat any nonzero interval as enabling vsync; DX12 clamps
intervals to the supported range 0 through 4. Actual behavior depends on
the backend, platform, and driver.
On platforms where Defold owns the application loop, a positive
`display.update_frequency` or a positive value set by `sys.set_update_frequency()`
uses timer pacing and requests a swap interval of 0. The requested
swap interval is retained and applied again when the update frequency is set to 0.
This setting may be overridden by driver settings.
 * @param swap_interval target swap interval.
 * @example Setting the swap interval to swap every v-blank
```lua
sys.set_vsync_swap_interval(1)
```
 */
export function set_vsync_swap_interval(swap_interval: number): void;
export namespace sys_info {
/**
 * Platform API version.
 */
export let api_version: string;
/**
 * Operating-system-protected device identifier.
 */
export let device_ident_: string;
/**
 * Preferred device language, optionally followed by an ISO 15924 script code.
 */
export let device_language: string;
/**
 * Device model on iOS and Android.
 */
export let device_model_: string;
/**
 * Current GMT offset in minutes.
 */
export let gmt_offset: number;
/**
 * ISO 639 language code.
 */
export let language: string;
/**
 * Device manufacturer on iOS and Android.
 */
export let manufacturer_: string;
/**
 * Operating-system name.
 */
export let system_name: string;
/**
 * Operating-system version.
 */
export let system_version: string;
/**
 * ISO 3166-1 alpha-2 country code or UN M.49 numeric region code.
 */
export let territory: string;
/**
 * HTTP user agent on HTML5.
 */
export let user_agent_: string;
}export namespace sys_info_options {
/**
 * Omit operating-system-protected values such as `device_ident`.
 */
export let ignore_secure_: boolean;
}}

declare namespace tilemap {
export namespace TRANSFORM {
/**
 * flip tile horizontally
 */
export const H_FLIP: unknown;
/**
 * rotate tile 180 degrees clockwise
 */
export const ROTATE_180: unknown;
/**
 * rotate tile 270 degrees clockwise
 */
export const ROTATE_270: unknown;
/**
 * rotate tile 90 degrees clockwise
 */
export const ROTATE_90: unknown;
/**
 * flip tile vertically
 */
export const V_FLIP: unknown;
}/**
 * Get the bounds for a tile map. This function returns multiple values:
The lower left corner index x and y coordinates (1-indexed),
the tile map width and the tile map height.
The resulting values take all tile map layers into account, meaning that
the bounds are calculated as if all layers were collapsed into one.
 * @param url the tile map
 * @returns x coordinate of the bottom left corner & y coordinate of the bottom left corner & number of columns (width) in the tile map & number of rows (height) in the tile map
 * @example ```lua
-- get the level bounds.
local x, y, w, h = tilemap.get_bounds("/level#tilemap")
```
 */
export function get_bounds(url: string | hash | url): LuaMultiReturn<[number, number, number, number]>;
/**
 * Get the tile set at the specified position in the tilemap.
The position is identified by the tile index starting at origin
with index 1, 1. (see tilemap.set_tile())
Which tile map and layer to query is identified by the URL and the
layer name parameters.
 * @param url the tile map
 * @param layer name of the layer for the tile
 * @param x x-coordinate of the tile
 * @param y y-coordinate of the tile
 * @returns index of the tile
 * @example ```lua
-- get the tile under the player.
local tileno = tilemap.get_tile("/level#tilemap", "foreground", self.player_x, self.player_y)
```
 */
export function get_tile(url: string | hash | url, layer: string | hash, x: number, y: number): number;
/**
 * Get the tile information at the specified position in the tilemap.
The position is identified by the tile index starting at origin
with index 1, 1. (see tilemap.set_tile())
Which tile map and layer to query is identified by the URL and the
layer name parameters.
 * @param url the tile map
 * @param layer name of the layer for the tile
 * @param x x-coordinate of the tile
 * @param y y-coordinate of the tile
 * @example ```lua
-- get the tile under the player.
local tile_info = tilemap.get_tile_info("/level#tilemap", "foreground", self.player_x, self.player_y)
pprint(tile_info)
-- {
--    index = 0,
--    h_flip = false,
--    v_flip = true,
--    rotate_90 = false
-- }
```
 */
export function get_tile_info(url: string | hash | url, layer: string | hash, x: number, y: number): {index: number, h_flip: boolean, v_flip: boolean, rotate_90: boolean};
/**
 * Retrieves all the tiles for the specified layer in the tilemap.
It returns a table of rows where the keys are the
tile positions (see tilemap.get_bounds()).
You can iterate it using `tiles[row_index][column_index]`.
 * @param url the tilemap
 * @param layer the name of the layer for the tiles
 * @example ```lua
local left, bottom, columns_count, rows_count = tilemap.get_bounds("#tilemap")
local tiles = tilemap.get_tiles("#tilemap", "layer")
local tile, count = 0, 0
for row_index = bottom, bottom + rows_count - 1 do
    for column_index = left, left + columns_count - 1 do
        tile = tiles[row_index][column_index]
        count = count + 1
    end
end
```
 */
export function get_tiles(url: string | hash | url, layer: string | hash): { [key:number]: { [key:number]: number } };
/**
 * Resets a shader constant for a tile map component.
The constant must be defined in the material assigned to the tile map.
Resetting a constant through this function implies that the value defined in the material will be used.
Which tile map to reset a constant for is identified by the URL.
 * @param url the tile map that should have a constant reset
 * @param constant name of the constant
 * @example The following examples assumes that the tile map has id "tilemap" and that the default-material in builtins is used, which defines the constant "tint".
If you assign a custom material to the tile map, you can reset the constants defined there in the same manner.
How to reset the tinting of a tile map:
```lua
function init(self)
    tilemap.reset_constant("#tilemap", "tint")
end
```
 */
export function reset_constant(url: string | hash | url, constant: string | hash): void;
/**
 * Replace a tile in a tile map with a new tile.
The coordinates of the tiles are indexed so that the "first" tile just
above and to the right of origin has coordinates 1,1.
Tiles to the left of and below origin are indexed 0, -1, -2 and so forth.

+-------+-------+------+------+
|  0,3  |  1,3  | 2,3  | 3,3  |
+-------+-------+------+------+
|  0,2  |  1,2  | 2,2  | 3,2  |
+-------+-------+------+------+
|  0,1  |  1,1  | 2,1  | 3,1  |
+-------O-------+------+------+
|  0,0  |  1,0  | 2,0  | 3,0  |
+-------+-------+------+------+


The coordinates must be within the bounds of the tile map as it were created.
That is, it is not possible to extend the size of a tile map by setting tiles outside the edges.
To clear a tile, set the tile to number 0. Which tile map and layer to manipulate is identified by the URL and the layer name parameters.
 * @param url the tile map
 * @param layer name of the layer for the tile
 * @param x x-coordinate of the tile
 * @param y y-coordinate of the tile
 * @param tile index of new tile to set. 0 resets the cell
 * @param transform_bitmask optional flip and/or rotation should be applied to the tile
 * @example ```lua
-- Clear the tile under the player.
tilemap.set_tile("/level#tilemap", "foreground", self.player_x, self.player_y, 0)

-- Set tile with different combination of flip and rotation
tilemap.set_tile("#tilemap", "layer1", x, y, 0, tilemap.H_FLIP + tilemap.V_FLIP + tilemap.ROTATE_90)
tilemap.set_tile("#tilemap", "layer1", x, y, 0, tilemap.H_FLIP + tilemap.ROTATE_270)
tilemap.set_tile("#tilemap", "layer1", x, y, 0, tilemap.V_FLIP + tilemap.H_FLIP)
tilemap.set_tile("#tilemap", "layer1", x, y, 0, tilemap.ROTATE_180)
```
 */
export function set_tile(url: string | hash | url, layer: string | hash, x: number, y: number, tile: number, transform_bitmask?: any): void;
/**
 * Sets the visibility of the tilemap layer
 * @param url the tile map
 * @param layer name of the layer for the tile
 * @param visible should the layer be visible
 * @example ```lua
-- Disable rendering of the layer
tilemap.set_visible("/level#tilemap", "foreground", false)
```
 */
export function set_visible(url: string | hash | url, layer: string | hash, visible: boolean): void;
}

declare namespace timer {
/**
 * Indicates an invalid timer handle
 * @param value
 */
export const INVALID_TIMER_HANDLE: number;
/**
 * You may cancel a timer from inside a timer callback.
Cancelling a timer that is already executed or cancelled is safe.
 * @param handle the timer handle returned by timer.delay()
 * @returns `true` if the timer was active and cancelled, `false` if the timer was already cancelled or complete
 * @example ```lua
self.handle = timer.delay(1, true, function() print("print every second") end)
...
local cancelled = timer.cancel(self.handle)
if not cancelled then
   print("the timer is already cancelled")
end
```
 */
export function cancel(handle: any): boolean;
/**
 * Adds a timer and returns a unique handle.
You may create more timers from inside a timer callback.
Using a delay of 0 will result in a timer that triggers at the next frame just before
script update functions.
If you want a timer that triggers on each frame, set delay to 0.0f and repeat to true.
Timers created within a script will automatically die when the script is deleted.
 * @param delay time interval in seconds
 * @param repeating true = repeat timer until cancel, false = one-shot timer
 * @param callback timer callback function

`self`
script_instance The current script instance
`handle`
timer_handle The handle of the timer
`time_elapsed`
number The elapsed time - on first trigger it is time since timer.delay call, otherwise time since last trigger

 * @returns identifier for the create timer, returns timer.INVALID_TIMER_HANDLE if the timer can not be created
 * @example A simple one-shot timer
```lua
timer.delay(1, false, function() print("print in one second") end)
```

Repetitive timer which canceled after 10 calls
```lua
local function call_every_second(self, handle, time_elapsed)
  self.counter = self.counter + 1
  print("Call #", self.counter)
  if self.counter == 10 then
    timer.cancel(handle) -- cancel timer after 10 calls
  end
end

self.counter = 0
timer.delay(1, true, call_every_second)
```
 */
export function delay(delay: number, repeating: boolean, callback: (this: any, handle: number, time_elapsed: number,) => void): unknown;
/**
 * Get information about timer.
 * @param handle the timer handle returned by timer.delay()
 * @returns timer information, or `nil` if the timer is cancelled or complete
 * @example ```lua
self.handle = timer.delay(1, true, function() print("print every second") end)
...
local result = timer.get_info(self.handle)
if not result then
   print("the timer is already cancelled or complete")
else
   pprint(result) -- delay, time_remaining, repeating
end
```
 */
export function get_info(handle: any): undefined | { time_remaining: number, delay: number, repeating: boolean };
export namespace info {
/**
 * Timer interval.
 */
export let delay: number;
/**
 * Whether the timer repeats until cancelled.
 */
export let repeating: boolean;
/**
 * Time remaining until the next callback.
 */
export let time_remaining: number;
}/**
 * Manual triggering a callback for a timer.
 * @param handle the timer handle returned by timer.delay()
 * @returns `true` if the timer was active and triggered, `false` if the timer was already cancelled or complete
 * @example ```lua
self.handle = timer.delay(1, true, function() print("print every second or manually by timer.trigger") end)
...
local triggered = timer.trigger(self.handle)
if not triggered then
   print("the timer is already cancelled or complete")
end
```
 */
export function trigger(handle: any): boolean;
}

declare namespace types {
/**
 * Check if passed type is hash.
 * @param var_ Variable to check type
 */
export function is_hash(var_: any): var_ is hash;
/**
 * Check if passed type is matrix4.
 * @param var_ Variable to check type
 */
export function is_matrix4(var_: any): var_ is vmath.matrix4;
/**
 * Check if passed type is quaternion.
 * @param var_ Variable to check type
 */
export function is_quat(var_: any): var_ is vmath.quaternion;
/**
 * Check if passed type is URL.
 * @param var_ Variable to check type
 */
export function is_url(var_: any): var_ is url;
/**
 * Check if passed type is vector.
 * @param var_ Variable to check type
 */
export function is_vector(var_: any): var_ is vmath.vector;
/**
 * Check if passed type is vector3.
 * @param var_ Variable to check type
 */
export function is_vector3(var_: any): var_ is vmath.vector3;
/**
 * Check if passed type is vector4.
 * @param var_ Variable to check type
 */
export function is_vector4(var_: any): var_ is vmath.vector4;
}

declare namespace vmath {
/**
 * Clamp input value to be in range of [min, max]. In case if input value has vector3|vector4 type
return new vector3|vector4 with clamped value at every vector's element.
Min/max arguments can be vector3|vector4. In that case clamp excuted per every vector's element
 * @param value Input value or vector of values
 * @param min Min value(s) border
 * @param max Max value(s) border
 * @returns Clamped value or vector
 * @example ```lua
local value1 = 56
print(vmath.clamp(value1, 89, 134)) -> 89
local v2 = vmath.vector3(190, 190, -10)
print(vmath.clamp(v2, -50, 150)) -> vmath.vector3(150, 150, -10)
local v3 = vmath.vector4(30, -30, 45, 1)
print(vmath.clamp(v3, 0, 20)) -> vmath.vector4(20, 0, 20, 1)

local min_v = vmath.vector4(0, -10, -10, 1)
print(vmath.clamp(v3, min_v, 20)) -> vmath.vector4(20, -10, 20, 1)
```
 */
export function clamp(value: number | vmath.vector3 | vmath.vector4, min: number | vmath.vector3 | vmath.vector4, max: number | vmath.vector3 | vmath.vector4): number | vmath.vector3 | vmath.vector4;
/**
 * Calculates the conjugate of a quaternion. The result is a
quaternion with the same magnitudes but with the sign of
the imaginary (vector) parts changed:
`q* = [w, -v]`
 * @param q1 quaternion of which to calculate the conjugate
 * @returns the conjugate
 * @example ```lua
local quat = vmath.quat(1, 2, 3, 4)
print(vmath.conj(quat)) --> vmath.quat(-1, -2, -3, 4)
```
 */
export function conj(q1: vmath.quaternion): vmath.quaternion;
/**
 * Given two linearly independent vectors P and Q, the cross product,
P &#x00D7; Q, is a vector that is perpendicular to both P and Q and
therefore normal to the plane containing them.
If the two vectors have the same direction (or have the exact
opposite direction from one another, i.e. are not linearly independent)
or if either one has zero length, then their cross product is zero.
 * @param v1 first vector
 * @param v2 second vector
 * @returns a new vector representing the cross product
 * @example ```lua
local vec1 = vmath.vector3(1, 0, 0)
local vec2 = vmath.vector3(0, 1, 0)
print(vmath.cross(vec1, vec2)) --> vmath.vector3(0, 0, 1)
local vec3 = vmath.vector3(-1, 0, 0)
print(vmath.cross(vec1, vec3)) --> vmath.vector3(0, -0, 0)
```
 */
export function cross(v1: vmath.vector3, v2: vmath.vector3): vmath.vector3;
/**
 * The returned value is a scalar defined as:
`P &#x22C5; Q = |P| |Q| cos &#x03B8;`
where &#x03B8; is the angle between the vectors P and Q.

If the dot product is positive then the angle between the vectors is below 90 degrees.
If the dot product is zero the vectors are perpendicular (at right-angles to each other).
If the dot product is negative then the angle between the vectors is more than 90 degrees.

 * @param v1 first vector
 * @param v2 second vector
 * @returns dot product
 * @example ```lua
if vmath.dot(vector1, vector2) == 0 then
    -- The two vectors are perpendicular (at right-angles to each other)
    ...
end
```
 */
export function dot(v1: vmath.vector3 | vmath.vector4, v2: vmath.vector3 | vmath.vector4): number;
/**
 * Converts euler angles (x, y, z) in degrees into a quaternion
The error is guaranteed to be less than 0.001.
If the first argument is vector3, its values are used as x, y, z angles.
 * @param x rotation around x-axis in degrees or vector3 with euler angles in degrees
 * @param y rotation around y-axis in degrees
 * @param z rotation around z-axis in degrees
 * @returns quaternion describing an equivalent rotation (231 (YZX) rotation sequence)
 * @example ```lua
local q = vmath.euler_to_quat(0, 45, 90)
print(q) --> vmath.quat(0.27059805393219, 0.27059805393219, 0.65328145027161, 0.65328145027161)

local v = vmath.vector3(0, 0, 90)
print(vmath.euler_to_quat(v)) --> vmath.quat(0, 0, 0.70710676908493, 0.70710676908493)
```
 */
export function euler_to_quat(x: number | vmath.vector3, y?: number, z?: number): vmath.quaternion;
/**
 * The resulting matrix is the inverse of the supplied matrix.
⚠ For ortho-normal matrices, e.g. regular object transformation,
use `vmath.ortho_inv()` instead.
The specialized inverse for ortho-normalized matrices is much faster
than the general inverse.
 * @param m1 matrix to invert
 * @returns inverse of the supplied matrix
 * @example ```lua
local mat1 = vmath.matrix4_rotation_z(3.141592653)
local mat2 = vmath.inv(mat1)
-- M * inv(M) = identity matrix
print(mat1 * mat2) --> vmath.matrix4(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
```
 */
export function inv(m1: vmath.matrix4): vmath.matrix4;
/**
 * Returns the length of the supplied vector or quaternion.
If you are comparing the lengths of vectors or quaternions, you should compare
the length squared instead as it is slightly more efficient to calculate
(it eliminates a square root calculation).
 * @param v value of which to calculate the length
 * @returns length
 * @example ```lua
if vmath.length(self.velocity) < max_velocity then
    -- The speed (velocity vector) is below max.

    -- TODO: max_velocity can be expressed as squared
    -- so we can compare with length_sqr() instead.
    ...
end
```
 */
export function length(v: vmath.vector3 | vmath.vector4 | vmath.quaternion): number;
/**
 * Returns the squared length of the supplied vector or quaternion.
 * @param v value of which to calculate the squared length
 * @returns squared length
 * @example ```lua
if vmath.length_sqr(vector1) < vmath.length_sqr(vector2) then
    -- Vector 1 has less magnitude than vector 2
    ...
end
```
 */
export function length_sqr(v: vmath.vector3 | vmath.vector4 | vmath.quaternion): number;
/**
 * Linearly interpolate between two vectors. The function
treats the vectors as positions and interpolates between
the positions in a straight line. Lerp is useful to describe
transitions from one place to another over time.
⚠ The function does not clamp t between 0 and 1.
 * @param t interpolation parameter, 0-1
 * @param v1 vector to lerp from
 * @param v2 vector to lerp to
 * @returns the lerped vector
 * @example ```lua
function init(self)
    self.t = 0
end

function update(self, dt)
    self.t = self.t + dt
    if self.t <= 1 then
        local startpos = vmath.vector3(0, 600, 0)
        local endpos = vmath.vector3(600, 0, 0)
        local pos = vmath.lerp(self.t, startpos, endpos)
        go.set_position(pos, "go")
    end
end
```
 */
export function lerp(t: number, v1: vmath.vector3 | vmath.vector4, v2: vmath.vector3 | vmath.vector4): vmath.vector3 | vmath.vector4;
/**
 * Linearly interpolate between two quaternions. Linear
interpolation of rotations are only useful for small
rotations. For interpolations of arbitrary rotations,
vmath.slerp yields much better results.
⚠ The function does not clamp t between 0 and 1.
 * @param t interpolation parameter, 0-1
 * @param q1 quaternion to lerp from
 * @param q2 quaternion to lerp to
 * @returns the lerped quaternion
 * @example ```lua
function init(self)
    self.t = 0
end

function update(self, dt)
    self.t = self.t + dt
    if self.t <= 1 then
        local startrot = vmath.quat_rotation_z(0)
        local endrot = vmath.quat_rotation_z(3.141592653)
        local rot = vmath.lerp(self.t, startrot, endrot)
        go.set_rotation(rot, "go")
    end
end
```
 */
export function lerp(t: number, q1: vmath.quaternion, q2: vmath.quaternion): vmath.quaternion;
/**
 * Linearly interpolate between two values. Lerp is useful
to describe transitions from one value to another over time.
⚠ The function does not clamp t between 0 and 1.
 * @param t interpolation parameter, 0-1
 * @param n1 number to lerp from
 * @param n2 number to lerp to
 * @returns the lerped number
 * @example ```lua
function init(self)
    self.t = 0
end

function update(self, dt)
    self.t = self.t + dt
    if self.t <= 1 then
        local startx = 0
        local endx = 600
        local x = vmath.lerp(self.t, startx, endx)
        go.set_position(vmath.vector3(x, 100, 0), "go")
    end
end
```
 */
export function lerp(t: number, n1: number, n2: number): number;
export namespace matrix4 {
/**
 * column 0
 */
export let c0: vmath.vector4;
/**
 * column 1
 */
export let c1: vmath.vector4;
/**
 * column 2
 */
export let c2: vmath.vector4;
/**
 * column 3
 */
export let c3: vmath.vector4;
/**
 * row 0, column 0
 */
export let m00: number;
/**
 * row 0, column 1
 */
export let m01: number;
/**
 * row 0, column 2
 */
export let m02: number;
/**
 * row 0, column 3
 */
export let m03: number;
/**
 * row 1, column 0
 */
export let m10: number;
/**
 * row 1, column 1
 */
export let m11: number;
/**
 * row 1, column 2
 */
export let m12: number;
/**
 * row 1, column 3
 */
export let m13: number;
/**
 * row 2, column 0
 */
export let m20: number;
/**
 * row 2, column 1
 */
export let m21: number;
/**
 * row 2, column 2
 */
export let m22: number;
/**
 * row 2, column 3
 */
export let m23: number;
/**
 * row 3, column 0
 */
export let m30: number;
/**
 * row 3, column 1
 */
export let m31: number;
/**
 * row 3, column 2
 */
export let m32: number;
/**
 * row 3, column 3
 */
export let m33: number;
}/**
 * The resulting identity matrix describes a transform with
no translation or rotation.
 * @returns identity matrix
 * @example ```lua
local mat = vmath.matrix4()
print(mat) --> vmath.matrix4(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
-- get column 0:
print(mat.c0) --> vmath.vector4(1, 0, 0, 0)
-- get the value in row 3 and column 2:
print(mat.m32) --> 0
```
 */
export function matrix4(): vmath.matrix4;
/**
 * Creates a new matrix with all components set to the
corresponding values from the supplied matrix. I.e.
the function creates a copy of the given matrix.
 * @param m1 existing matrix
 * @returns matrix which is a copy of the specified matrix
 * @example ```lua
local mat1 = vmath.matrix4_rotation_x(3.141592653)
local mat2 = vmath.matrix4(mat1)
if mat1 == mat2 then
    -- yes, they are equal
    print(mat2) --> vmath.matrix4(1, 0, 0, 0, 0, -1, 8.7422776573476e-08, 0, 0, -8.7422776573476e-08, -1, 0, 0, 0, 0, 1)
end
```
 */
export function matrix4(m1: vmath.matrix4): vmath.matrix4;
/**
 * The resulting matrix describes a rotation around the axis by the specified angle.
 * @param v axis
 * @param angle angle in radians
 * @returns matrix represented by axis and angle
 * @example ```lua
local vec = vmath.vector4(1, 1, 0, 0)
local axis = vmath.vector3(0, 0, 1) -- z-axis
local mat = vmath.matrix4_axis_angle(axis, 3.141592653)
print(mat * vec) --> vmath.vector4(-0.99999994039536, -1.0000001192093, 0, 0)
```
 */
export function matrix4_axis_angle(v: vmath.vector3, angle: number): vmath.matrix4;
/**
 * Creates a new matrix constructed from separate
translation vector, roation quaternion and scale vector
 * @param translation translation
 * @param rotation rotation
 * @param scale scale
 * @returns new matrix4
 * @example ```lua
local translation = vmath.vector3(103, -95, 14)
local quat = vmath.quat(1, 2, 3, 4)
local scale = vmath.vector3(1, 0.5, 0.5)
local result = vmath.matrix4_compose(translation, quat, scale)
print(result) --> vmath.matrix4(-25, -10, 11, 103, 28, -9.5, 2, -95, -10, 10, -4.5, 14, 0, 0, 0, 1)
```
 */
export function matrix4_compose(translation: vmath.vector3 | vmath.vector4, rotation: vmath.quaternion, scale: vmath.vector3): vmath.matrix4;
/**
 * Constructs a frustum matrix from the given values. The left, right,
top and bottom coordinates of the view cone are expressed as distances
from the center of the near clipping plane. The near and far coordinates
are expressed as distances from the tip of the view frustum cone.
 * @param left coordinate for left clipping plane
 * @param right coordinate for right clipping plane
 * @param bottom coordinate for bottom clipping plane
 * @param top coordinate for top clipping plane
 * @param near coordinate for near clipping plane
 * @param far coordinate for far clipping plane
 * @returns matrix representing the frustum
 * @example ```lua
-- Construct a projection frustum with a vertical and horizontal
-- FOV of 45 degrees. Useful for rendering a square view.
local proj = vmath.matrix4_frustum(-1, 1, -1, 1, 1, 1000)
render.set_projection(proj)
```
 */
export function matrix4_frustum(left: number, right: number, bottom: number, top: number, near: number, far: number): vmath.matrix4;
/**
 * The resulting matrix is created from the supplied look-at parameters.
This is useful for constructing a view matrix for a camera or
rendering in general.
 * @param eye eye position
 * @param look_at look-at position
 * @param up up vector
 * @returns look-at matrix
 * @example ```lua
-- Set up a perspective camera at z 100 with 45 degrees (pi/2) FOV
-- Aspect ratio 4:3
local eye = vmath.vector3(0, 0, 100)
local look_at = vmath.vector3(0, 0, 0)
local up = vmath.vector3(0, 1, 0)
local view = vmath.matrix4_look_at(eye, look_at, up)
render.set_view(view)
local proj = vmath.matrix4_perspective(3.141592/2, 4/3, 1, 1000)
render.set_projection(proj)
```
 */
export function matrix4_look_at(eye: vmath.vector3, look_at: vmath.vector3, up: vmath.vector3): vmath.matrix4;
/**
 * Creates an orthographic projection matrix.
This is useful to construct a projection matrix for a camera or rendering in general.
 * @param left coordinate for left clipping plane
 * @param right coordinate for right clipping plane
 * @param bottom coordinate for bottom clipping plane
 * @param top coordinate for top clipping plane
 * @param near coordinate for near clipping plane
 * @param far coordinate for far clipping plane
 * @returns orthographic projection matrix
 * @example ```lua
-- Set up an orthographic projection based on the width and height
-- of the game window.
local w = render.get_width()
local h = render.get_height()
local proj = vmath.matrix4_orthographic(- w / 2, w / 2, -h / 2, h / 2, -1000, 1000)
render.set_projection(proj)
```
 */
export function matrix4_orthographic(left: number, right: number, bottom: number, top: number, near: number, far: number): vmath.matrix4;
/**
 * Creates a perspective projection matrix.
This is useful to construct a projection matrix for a camera or rendering in general.
 * @param fov angle of the full vertical field of view in radians
 * @param aspect aspect ratio
 * @param near coordinate for near clipping plane
 * @param far coordinate for far clipping plane
 * @returns perspective projection matrix
 * @example ```lua
-- Set up a perspective camera at z 100 with 45 degrees (pi/2) FOV
-- Aspect ratio 4:3
local eye = vmath.vector3(0, 0, 100)
local look_at = vmath.vector3(0, 0, 0)
local up = vmath.vector3(0, 1, 0)
local view = vmath.matrix4_look_at(eye, look_at, up)
render.set_view(view)
local proj = vmath.matrix4_perspective(3.141592/2, 4/3, 1, 1000)
render.set_projection(proj)
```
 */
export function matrix4_perspective(fov: number, aspect: number, near: number, far: number): vmath.matrix4;
/**
 * The resulting matrix describes the same rotation as the quaternion, but does not have any translation (also like the quaternion).
 * @param q quaternion to create matrix from
 * @returns matrix represented by quaternion
 * @example ```lua
local vec = vmath.vector4(1, 1, 0, 0)
local quat = vmath.quat_rotation_z(3.141592653)
local mat = vmath.matrix4_quat(quat)
print(mat * vec) --> vmath.matrix4_frustum(-1, 1, -1, 1, 1, 1000)
```
 */
export function matrix4_quat(q: vmath.quaternion): vmath.matrix4;
/**
 * The resulting matrix describes a rotation around the x-axis
by the specified angle.
 * @param angle angle in radians around x-axis
 * @returns matrix from rotation around x-axis
 * @example ```lua
local vec = vmath.vector4(1, 1, 0, 0)
local mat = vmath.matrix4_rotation_x(3.141592653)
print(mat * vec) --> vmath.vector4(1, -1, -8.7422776573476e-08, 0)
```
 */
export function matrix4_rotation_x(angle: number): vmath.matrix4;
/**
 * The resulting matrix describes a rotation around the y-axis
by the specified angle.
 * @param angle angle in radians around y-axis
 * @returns matrix from rotation around y-axis
 * @example ```lua
local vec = vmath.vector4(1, 1, 0, 0)
local mat = vmath.matrix4_rotation_y(3.141592653)
print(mat * vec) --> vmath.vector4(-1, 1, 8.7422776573476e-08, 0)
```
 */
export function matrix4_rotation_y(angle: number): vmath.matrix4;
/**
 * The resulting matrix describes a rotation around the z-axis
by the specified angle.
 * @param angle angle in radians around z-axis
 * @returns matrix from rotation around z-axis
 * @example ```lua
local vec = vmath.vector4(1, 1, 0, 0)
local mat = vmath.matrix4_rotation_z(3.141592653)
print(mat * vec) --> vmath.vector4(-0.99999994039536, -1.0000001192093, 0, 0)
```
 */
export function matrix4_rotation_z(angle: number): vmath.matrix4;
/**
 * Creates a new matrix constructed from scale vector
 * @param scale scale
 * @returns new matrix4
 * @example ```lua
local scale = vmath.vector3(1, 0.5, 0.5)
local result = vmath.matrix4_scale(scale)
print(result) --> vmath.matrix4(1, 0, 0, 0, 0, 0.5, 0, 0, 0, 0, 0.5, 0, 0, 0, 0, 1)
```
 */
export function matrix4_scale(scale: vmath.vector3): vmath.matrix4;
/**
 * creates a new matrix4 from uniform scale
 * @param scale scale
 * @returns new matrix4
 * @example ```lua
local result = vmath.matrix4_scale(0.5)
print(result) --> vmath.matrix4(0.5, 0, 0, 0, 0, 0.5, 0, 0, 0, 0, 0.5, 0, 0, 0, 0, 1)
```
 */
export function matrix4_scale(scale: number): vmath.matrix4;
/**
 * Creates a new matrix4 from three scale components
 * @param scale_x scale along X axis
 * @param scale_y sclae along Y axis
 * @param scale_z scale along Z asis
 * @returns new matrix4
 * @example ```lua
local result = vmath.matrix4_scale(1, 0.5, 0.5)
print(result) --> vmath.matrix4(1, 0, 0, 0, 0, 0.5, 0, 0, 0, 0, 0.5, 0, 0, 0, 0, 1)
```
 */
export function matrix4_scale(scale_x: number, scale_y: number, scale_z: number): vmath.matrix4;
/**
 * The resulting matrix describes a translation of a point
in euclidean space.
 * @param position position vector to create matrix from
 * @returns matrix from the supplied position vector
 * @example ```lua
-- Set camera view from custom view and translation matrices
local mat_trans = vmath.matrix4_translation(vmath.vector3(0, 10, 100))
local mat_view  = vmath.matrix4_rotation_y(-3.141592/4)
render.set_view(mat_view * mat_trans)
```
 */
export function matrix4_translation(position: vmath.vector3 | vmath.vector4): vmath.matrix4;
/**
 * Performs an element wise multiplication between two vectors of the same type
The returned value is a vector defined as (e.g. for a vector3):
`v = vmath.mul_per_elem(a, b) = vmath.vector3(a.x * b.x, a.y * b.y, a.z * b.z)`
 * @param v1 first vector
 * @param v2 second vector
 * @returns multiplied vector
 * @example ```lua
local blend_color = vmath.mul_per_elem(color1, color2)
```
 */
export function mul_per_elem(v1: vmath.vector3 | vmath.vector4, v2: vmath.vector3 | vmath.vector4): vmath.vector3 | vmath.vector4;
/**
 * Normalizes a vector, i.e. returns a new vector with the same
direction as the input vector, but with length 1.
⚠ The length of the vector must be above 0, otherwise a
division-by-zero will occur.
 * @param v1 vector to normalize
 * @returns new normalized vector
 * @example ```lua
local vec = vmath.vector3(1, 2, 3)
local norm_vec = vmath.normalize(vec)
print(norm_vec) --> vmath.vector3(0.26726123690605, 0.5345224738121, 0.80178368091583)
print(vmath.length(norm_vec)) --> 0.99999994039536
```
 */
export function normalize(v1: vmath.vector3 | vmath.vector4 | vmath.quaternion): vmath.vector3 | vmath.vector4 | vmath.quaternion;
/**
 * The resulting matrix is the inverse of the supplied matrix.
The supplied matrix has to be an ortho-normal matrix, e.g.
describe a regular object transformation.
⚠ For matrices that are not ortho-normal
use the general inverse `vmath.inv()` instead.
 * @param m1 ortho-normalized matrix to invert
 * @returns inverse of the supplied matrix
 * @example ```lua
local mat1 = vmath.matrix4_rotation_z(3.141592653)
local mat2 = vmath.ortho_inv(mat1)
-- M * inv(M) = identity matrix
print(mat1 * mat2) --> vmath.matrix4(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
```
 */
export function ortho_inv(m1: vmath.matrix4): vmath.matrix4;
/**
 * Calculates the extent the projection of the first vector onto the second.
The returned value is a scalar p defined as:
`p = |P| cos &#x03B8; / |Q|`
where &#x03B8; is the angle between the vectors P and Q.
 * @param v1 vector to be projected on the second
 * @param v2 vector onto which the first will be projected, must not have zero length
 * @returns the projected extent of the first vector onto the second
 * @example ```lua
local v1 = vmath.vector3(1, 1, 0)
local v2 = vmath.vector3(2, 0, 0)
print(vmath.project(v1, v2)) --> 0.5
```
 */
export function project(v1: vmath.vector3, v2: vmath.vector3): number;
/**
 * Creates a new identity quaternion. The identity
quaternion is equal to:
`vmath.quat(0, 0, 0, 1)`
 * @returns new identity quaternion
 * @example ```lua
local quat = vmath.quat()
print(quat) --> vmath.quat(0, 0, 0, 1)
print(quat.w) --> 1
```
 */
export function quat(): vmath.quaternion;
/**
 * Creates a new quaternion with all components set to the
corresponding values from the supplied quaternion. I.e.
This function creates a copy of the given quaternion.
 * @param q1 existing quaternion
 * @returns new quaternion
 * @example ```lua
local quat1 = vmath.quat(1, 2, 3, 4)
local quat2 = vmath.quat(quat1)
if quat1 == quat2 then
    -- yes, they are equal
    print(quat2) --> vmath.quat(1, 2, 3, 4)
end
```
 */
export function quat(q1: vmath.quaternion): vmath.quaternion;
/**
 * Creates a new quaternion with the components set
according to the supplied parameter values.
 * @param x x coordinate
 * @param y y coordinate
 * @param z z coordinate
 * @param w w coordinate
 * @returns new quaternion
 * @example ```lua
local quat = vmath.quat(1, 2, 3, 4)
print(quat) --> vmath.quat(1, 2, 3, 4)
```
 */
export function quat(x: number, y: number, z: number, w: number): vmath.quaternion;
/**
 * The resulting quaternion describes a rotation of `angle`
radians around the axis described by the unit vector `v`.
 * @param v axis
 * @param angle angle
 * @returns quaternion representing the axis-angle rotation
 * @example ```lua
local axis = vmath.vector3(1, 0, 0)
local rot = vmath.quat_axis_angle(axis, 3.141592653)
local vec = vmath.vector3(1, 1, 0)
print(vmath.rotate(rot, vec)) --> vmath.vector3(1, -1, -8.7422776573476e-08)
```
 */
export function quat_axis_angle(v: vmath.vector3, angle: number): vmath.quaternion;
/**
 * The resulting quaternion describes the rotation from the
identity quaternion (no rotation) to the coordinate system
as described by the given x, y and z base unit vectors.
 * @param x x base vector
 * @param y y base vector
 * @param z z base vector
 * @returns quaternion representing the rotation of the specified base vectors
 * @example ```lua
-- Axis rotated 90 degrees around z.
local rot_x = vmath.vector3(0, -1, 0)
local rot_y = vmath.vector3(1, 0, 0)
local z = vmath.vector3(0, 0, 1)
local rot1 = vmath.quat_basis(rot_x, rot_y, z)
local rot2 = vmath.quat_from_to(vmath.vector3(0, 1, 0), vmath.vector3(1, 0, 0))
if rot1 == rot2 then
    -- These quaternions are equal!
    print(rot2) --> vmath.quat(0, 0, -0.70710676908493, 0.70710676908493)
end
```
 */
export function quat_basis(x: vmath.vector3, y: vmath.vector3, z: vmath.vector3): vmath.quaternion;
/**
 * The resulting quaternion describes the rotation that,
if applied to the first vector, would rotate the first
vector to the second. The two vectors must be unit
vectors (of length 1).
⚠ The result is undefined if the two vectors point in opposite directions
 * @param v1 first unit vector, before rotation
 * @param v2 second unit vector, after rotation
 * @returns quaternion representing the rotation from first to second vector
 * @example ```lua
local v1 = vmath.vector3(1, 0, 0)
local v2 = vmath.vector3(0, 1, 0)
local rot = vmath.quat_from_to(v1, v2)
print(vmath.rotate(rot, v1)) --> vmath.vector3(0, 0.99999994039536, 0)
```
 */
export function quat_from_to(v1: vmath.vector3, v2: vmath.vector3): vmath.quaternion;
/**
 * Creates a new quaternion with the components set
according to the supplied parameter values.
 * @param matrix source matrix4
 * @returns new quaternion
 */
export function quat_matrix4(matrix: vmath.matrix4): vmath.quaternion;
/**
 * The resulting quaternion describes a rotation of `angle`
radians around the x-axis.
 * @param angle angle in radians around x-axis
 * @returns quaternion representing the rotation around the x-axis
 * @example ```lua
local rot = vmath.quat_rotation_x(3.141592653)
local vec = vmath.vector3(1, 1, 0)
print(vmath.rotate(rot, vec)) --> vmath.vector3(1, -1, -8.7422776573476e-08)
```
 */
export function quat_rotation_x(angle: number): vmath.quaternion;
/**
 * The resulting quaternion describes a rotation of `angle`
radians around the y-axis.
 * @param angle angle in radians around y-axis
 * @returns quaternion representing the rotation around the y-axis
 * @example ```lua
local rot = vmath.quat_rotation_y(3.141592653)
local vec = vmath.vector3(1, 1, 0)
print(vmath.rotate(rot, vec)) --> vmath.vector3(-1, 1, 8.7422776573476e-08)
```
 */
export function quat_rotation_y(angle: number): vmath.quaternion;
/**
 * The resulting quaternion describes a rotation of `angle`
radians around the z-axis.
 * @param angle angle in radians around z-axis
 * @returns quaternion representing the rotation around the z-axis
 * @example ```lua
local rot = vmath.quat_rotation_z(3.141592653)
local vec = vmath.vector3(1, 1, 0)
print(vmath.rotate(rot, vec)) --> vmath.vector3(-0.99999988079071, -1, 0)
```
 */
export function quat_rotation_z(angle: number): vmath.quaternion;
/**
 * Converts a quaternion into euler angles (r0, r1, r2), based on YZX rotation order.
To handle gimbal lock (singularity at r1 ~ +/- 90 degrees), the cut off is at r0 = +/- 88.85 degrees, which snaps to +/- 90.
The provided quaternion is expected to be normalized.
The error is guaranteed to be less than +/- 0.02 degrees
 * @param q source quaternion
 * @returns euler angle x in degrees & euler angle y in degrees & euler angle z in degrees
 * @example ```lua
local q = vmath.quat_rotation_z(math.rad(90))
print(vmath.quat_to_euler(q)) --> 0 0 90

local q2 = vmath.quat_rotation_y(math.rad(45)) * vmath.quat_rotation_z(math.rad(90))
local v = vmath.vector3(vmath.quat_to_euler(q2))
print(v) --> vmath.vector3(0, 45, 90)
```
 */
export function quat_to_euler(q: vmath.quaternion): LuaMultiReturn<[number, number, number]>;
export namespace quaternion {
/**
 * w component
 */
export let w: number;
/**
 * x component
 */
export let x: number;
/**
 * y component
 */
export let y: number;
/**
 * z component
 */
export let z: number;
}/**
 * Returns a new vector from the supplied vector that is
rotated by the rotation described by the supplied
quaternion.
 * @param q quaternion
 * @param v1 vector to rotate
 * @returns the rotated vector
 * @example ```lua
local vec = vmath.vector3(1, 1, 0)
local rot = vmath.quat_rotation_z(3.141592563)
print(vmath.rotate(rot, vec)) --> vmath.vector3(-1.0000002384186, -0.99999988079071, 0)
```
 */
export function rotate(q: vmath.quaternion, v1: vmath.vector3): vmath.vector3;
/**
 * Spherically interpolates between two vectors. The difference to
lerp is that slerp treats the vectors as directions instead of
positions in space.
The direction of the returned vector is interpolated by the angle
and the magnitude is interpolated between the magnitudes of the
from and to vectors.
⚠ Slerp is computationally more expensive than lerp.
The function does not clamp t between 0 and 1.
 * @param t interpolation parameter, 0-1
 * @param v1 vector to slerp from
 * @param v2 vector to slerp to
 * @returns the slerped vector
 * @example ```lua
function init(self)
    self.t = 0
end

function update(self, dt)
    self.t = self.t + dt
    if self.t <= 1 then
        local startpos = vmath.vector3(0, 600, 0)
        local endpos = vmath.vector3(600, 0, 0)
        local pos = vmath.slerp(self.t, startpos, endpos)
        go.set_position(pos, "go")
    end
end
```
 */
export function slerp(t: number, v1: vmath.vector3 | vmath.vector4, v2: vmath.vector3 | vmath.vector4): vmath.vector3 | vmath.vector4;
/**
 * Slerp travels the torque-minimal path maintaining constant
velocity, which means it travels along the straightest path along
the rounded surface of a sphere. Slerp is useful for interpolation
of rotations.
Slerp travels the torque-minimal path, which means it travels
along the straightest path the rounded surface of a sphere.
⚠ The function does not clamp t between 0 and 1.
 * @param t interpolation parameter, 0-1
 * @param q1 quaternion to slerp from
 * @param q2 quaternion to slerp to
 * @returns the slerped quaternion
 * @example ```lua
function init(self)
    self.t = 0
end

function update(self, dt)
    self.t = self.t + dt
    if self.t <= 1 then
        local startrot = vmath.quat_rotation_z(0)
        local endrot = vmath.quat_rotation_z(3.141592653)
        local rot = vmath.slerp(self.t, startrot, endrot)
        go.set_rotation(rot, "go")
    end
end
```
 */
export function slerp(t: number, q1: vmath.quaternion, q2: vmath.quaternion): vmath.quaternion;
/**
 * Creates a vector of arbitrary size. The vector is initialized
with numeric values from a table.
⚠ The table values are converted to floating point
values. If a value cannot be converted, a 0 is stored in that
value position in the vector.
 * @param t table of numbers
 * @example How to create a vector with custom data to be used for animation easing:
```lua
local values = { 0, 0.5, 0 }
local vec = vmath.vector(values)
print(vec) --> vmath.vector (size: 3)
print(vec[2]) --> 0.5
```
 */
export function vector(t: number[] | LuaSet<number>): vector;
export namespace vector3 {
/**
 * x component
 */
export let x: number;
/**
 * y component
 */
export let y: number;
/**
 * z component
 */
export let z: number;
}/**
 * Creates a new zero vector with all components set to 0.
 * @returns new zero vector
 * @example ```lua
local vec = vmath.vector3()
pprint(vec) --> vmath.vector3(0, 0, 0)
print(vec.x) --> 0
```
 */
export function vector3(): vmath.vector3;
/**
 * Creates a new vector with all components set to the
supplied scalar value.
 * @param n scalar value to splat
 * @returns new vector
 * @example ```lua
local vec = vmath.vector3(1.0)
print(vec) --> vmath.vector3(1, 1, 1)
print(vec.x) --> 1
```
 */
export function vector3(n: number): vmath.vector3;
/**
 * Creates a new vector with all components set to the
corresponding values from the supplied vector. I.e.
This function creates a copy of the given vector.
 * @param v1 existing vector
 * @returns new vector
 * @example ```lua
local vec1 = vmath.vector3(1.0)
local vec2 = vmath.vector3(vec1)
if vec1 == vec2 then
    -- yes, they are equal
    print(vec2) --> vmath.vector3(1, 1, 1)
end
```
 */
export function vector3(v1: vmath.vector3): vmath.vector3;
/**
 * Creates a new vector with the components set to the
supplied values.
 * @param x x coordinate
 * @param y y coordinate
 * @param z z coordinate
 * @returns new vector
 * @example ```lua
local vec = vmath.vector3(1.0, 2.0, 3.0)
print(vec) --> vmath.vector3(1, 2, 3)
print(-vec) --> vmath.vector3(-1, -2, -3)
print(vec * 2) --> vmath.vector3(2, 4, 6)
print(vec + vmath.vector3(2.0)) --> vmath.vector3(3, 4, 5)
print(vec - vmath.vector3(2.0)) --> vmath.vector3(-1, 0, 1)
```
 */
export function vector3(x: number, y: number, z: number): vmath.vector3;
export namespace vector4 {
/**
 * w component
 */
export let w: number;
/**
 * x component
 */
export let x: number;
/**
 * y component
 */
export let y: number;
/**
 * z component
 */
export let z: number;
}/**
 * Creates a new zero vector with all components set to 0.
 * @returns new zero vector
 * @example ```lua
local vec = vmath.vector4()
print(vec) --> vmath.vector4(0, 0, 0, 0)
print(vec.w) --> 0
```
 */
export function vector4(): vmath.vector4;
/**
 * Creates a new vector with all components set to the
supplied scalar value.
 * @param n scalar value to splat
 * @returns new vector
 * @example ```lua
local vec = vmath.vector4(1.0)
print(vec) --> vmath.vector4(1, 1, 1, 1)
print(vec.w) --> 1
```
 */
export function vector4(n: number): vmath.vector4;
/**
 * Creates a new vector with all components set to the
corresponding values from the supplied vector. I.e.
This function creates a copy of the given vector.
 * @param v1 existing vector
 * @returns new vector
 * @example ```lua
local vect1 = vmath.vector4(1.0)
local vect2 = vmath.vector4(vec1)
if vec1 == vec2 then
    -- yes, they are equal
    print(vec2) --> vmath.vector4(1, 1, 1, 1)
end
```
 */
export function vector4(v1: vmath.vector4): vmath.vector4;
/**
 * Creates a new vector with the components set to the
supplied values.
 * @param x x coordinate
 * @param y y coordinate
 * @param z z coordinate
 * @param w w coordinate
 * @returns new vector
 * @example ```lua
local vec = vmath.vector4(1.0, 2.0, 3.0, 4.0)
print(vec) --> vmath.vector4(1, 2, 3, 4)
print(-vec) --> vmath.vector4(-1, -2, -3, -4)
print(vec * 2) --> vmath.vector4(2, 4, 6, 8)
print(vec + vmath.vector4(2.0)) --> vmath.vector4(3, 4, 5, 6)
print(vec - vmath.vector4(2.0)) --> vmath.vector4(-1, 0, 1, 2)
```
 */
export function vector4(x: number, y: number, z: number, w: number): vmath.vector4;
}declare namespace vmath {
export function clamp(value: number, min: number | vmath.vector3 | vmath.vector4, max: number | vmath.vector3 | vmath.vector4): number;
export function clamp(value: vmath.vector3, min: number | vmath.vector3 | vmath.vector4, max: number | vmath.vector3 | vmath.vector4): vmath.vector3;
export function clamp(value: vmath.vector4, min: number | vmath.vector3 | vmath.vector4, max: number | vmath.vector3 | vmath.vector4): vmath.vector4;
export type matrix4 = number & {
		/**
			 * Multiplication Operator for Matrix4
			 * @see {@link https://typescripttolua.github.io/docs/advanced/language-extensions#operator-map-types|TSTL Docs}
			 */
		mul: LuaMultiplicationMethod<vmath.vector4, vmath.vector4> &
			LuaMultiplicationMethod<number, vmath.matrix4>;
		c0: vmath.vector4;
		c1: vmath.vector4;
		c2: vmath.vector4;
		c3: vmath.vector4;
		m00: number;
		m01: number;
		m02: number;
		m03: number;
		m10: number;
		m11: number;
		m12: number;
		m13: number;
		m20: number;
		m21: number;
		m22: number;
		m23: number;
		m30: number;
		m31: number;
		m32: number;
		m33: number;
	};
export function mul_per_elem(v1: vmath.vector3, v2: vmath.vector3): vmath.vector3;
export function mul_per_elem(v1: vmath.vector4, v2: vmath.vector4): vmath.vector4;
export function normalize(v1: vmath.vector3): vmath.vector3;
export function normalize(v1: vmath.vector4): vmath.vector4;
export function normalize(v1: vmath.quaternion): vmath.quaternion;
export function normalize(v1: vmath.vector): vmath.vector;
export type quaternion = number & {
		/**
			 * Multiplication Operator for Matrix4
			 * @see {@link https://typescripttolua.github.io/docs/advanced/language-extensions#operator-map-types|TSTL Docs}
			 */
		mul: LuaMultiplicationMethod<vmath.quaternion, vmath.quaternion>;
		x: number;
		y: number;
		z: number;
		w: number;
	};
export function slerp(t: number, v1: vmath.vector3, v2: vmath.vector3): vmath.vector3;
export function slerp(t: number, v1: vmath.vector4, v2: vmath.vector4): vmath.vector4;
export type vector = number & { [key: number]: number };
export type vector3 = number & {
		/**
		 * Addition Operator for Vector3
		 * @see {@link https://typescripttolua.github.io/docs/advanced/language-extensions#operator-map-types|TSTL Docs}
		 */
		add: LuaAdditionMethod<vmath.vector3, vmath.vector3>;
		/**
		 * Subtraction Operator for Vector3
		 * @see {@link https://typescripttolua.github.io/docs/advanced/language-extensions#operator-map-types|TSTL Docs}
		 */
		sub: LuaSubtractionMethod<vmath.vector3, vmath.vector3>;
		/**
		 * Multiplication Operator for Vector3
		 * @see {@link https://typescripttolua.github.io/docs/advanced/language-extensions#operator-map-types|TSTL Docs}
		 */
		mul: LuaMultiplicationMethod<number, vmath.vector3>;
		/**
		 * Division Operator for Vector3
		 * @see {@link https://typescripttolua.github.io/docs/advanced/language-extensions#operator-map-types|TSTL Docs}
		 */
		div: LuaDivisionMethod<number, vmath.vector3>;
		/**
		 * Negation Operator for Vector3
		 * @see {@link https://typescripttolua.github.io/docs/advanced/language-extensions#operator-map-types|TSTL Docs}
		 */
		unm: LuaNegationMethod<vmath.vector3>;
		x: number;
		y: number;
		z: number;
	};
export type vector4 = number & {
		/**
		 * Addition Operator for Vector4
		 * @see {@link https://typescripttolua.github.io/docs/advanced/language-extensions#operator-map-types|TSTL Docs}
		 */
		add: LuaAdditionMethod<vmath.vector4, vmath.vector4>;
		/**
		 * Subtraction Operator for Vector4
		 * @see {@link https://typescripttolua.github.io/docs/advanced/language-extensions#operator-map-types|TSTL Docs}
		 */
		sub: LuaSubtractionMethod<vmath.vector4, vmath.vector4>;
		/**
		 * Multiplication Operator for Vector4
		 * @see {@link https://typescripttolua.github.io/docs/advanced/language-extensions#operator-map-types|TSTL Docs}
		 */
		mul: LuaMultiplicationMethod<number, vmath.vector4>;
		/**
		 * Division Operator for Vector4
		 * @see {@link https://typescripttolua.github.io/docs/advanced/language-extensions#operator-map-types|TSTL Docs}
		 */
		div: LuaDivisionMethod<number, vmath.vector4>;
		/**
		 * Negation Operator for Vector4
		 * @see {@link https://typescripttolua.github.io/docs/advanced/language-extensions#operator-map-types|TSTL Docs}
		 */
		unm: LuaNegationMethod<vmath.vector4>;
		x: number;
		y: number;
		z: number;
		w: number;
	};
}

declare namespace window {
export namespace DIMMING {
/**
 * dimming mode off Dimming mode is used to control whether or not a mobile device should dim the screen after a period without user interaction.
 */
export const DIMMING_OFF: unknown;
/**
 * dimming mode on Dimming mode is used to control whether or not a mobile device should dim the screen after a period without user interaction.
 */
export const DIMMING_ON: unknown;
/**
 * dimming mode unknown Dimming mode is used to control whether or not a mobile device should dim the screen after a period without user interaction. This mode indicates that the dim mode can't be determined, or that the platform doesn't support dimming.
 */
export const DIMMING_UNKNOWN: unknown;
}export namespace WINDOW_EVENT {
/**
 * deiconified window event 📱 🪟 🐧 This event is sent to a window event listener when the game window or app screen is restored after being iconified.
 */
export const WINDOW_EVENT_DEICONIFIED: unknown;
/**
 * focus gained window event This event is sent to a window event listener when the game window or app screen has gained focus. This event is also sent at game startup and the engine gives focus to the game.
 */
export const WINDOW_EVENT_FOCUS_GAINED: unknown;
/**
 * focus lost window event This event is sent to a window event listener when the game window or app screen has lost focus.
 */
export const WINDOW_EVENT_FOCUS_LOST: unknown;
/**
 * iconify window event 📱 🪟 🐧 This event is sent to a window event listener when the game window or app screen is iconified (reduced to an application icon in a toolbar, application tray or similar).
 */
export const WINDOW_EVENT_ICONIFIED: unknown;
/**
 * resized window event This event is sent to a window event listener when the game window or app screen is resized. On iOS, it is also sent after orientation transitions and safe-area inset changes, even when the size is unchanged. After window.get_reserved_areas has been queried, changes to reserved areas also trigger this event on supported platforms. The current size is passed along in the data field to the event listener.
 */
export const WINDOW_EVENT_RESIZED: unknown;
}export namespace event_data {
/**
 * Window height after a resize.
 */
export let height_: number;
/**
 * Window width after a resize.
 */
export let width_: number;
}/**
 *  🤖 Returns the current dimming mode set on a mobile device.
The dimming mode specifies whether or not a mobile device should dim the screen after a period without user interaction.
On platforms that does not support dimming, `window.DIMMING_UNKNOWN` is always returned.
 * @returns The mode for screen dimming
 */
export function get_dim_mode(): unknown;
/**
 * This returns the content scale of the current display.
On HTML5, the scale respects `display.high_dpi`, `html5.min_pixel_ratio`
and `html5.max_pixel_ratio`. When High DPI is disabled, the scale is 1.
 * @returns The display scale
 */
export function get_display_scale(): number;
/**
 * This returns the current lock state of the mouse cursor
 * @returns The lock state
 */
export function get_mouse_lock(): boolean;
/**
 * Returns an array of active occlusion rectangles intersecting the game window,
such as camera cutouts and the Dynamic Island. Each rectangle is clipped to
the window and uses a bottom-left origin and pixel units matching
window.get_size. These coordinates are independent of GUI adjustment
and the project's logical resolution.
Supported on iOS 27.1+ and Android 9 (API level 28)+. On iOS, rectangles
include the interaction margins supplied by UIKit. On Android, rectangles
describe display cutouts. Folds, system bars, keyboards, and gesture areas
are not reported by this API.
Unsupported platforms and windows with no reported occlusions return an
empty table. An empty result does not guarantee that the whole window is
safe; use window.get_safe_area when a safe layout rectangle is needed.
Query once during initialization and again following
window.WINDOW_EVENT_RESIZED. On supported platforms this event also
refreshes reserved areas when their geometry changes without a size change.
The returned table is a snapshot and is not modified by subsequent events.
 * @returns array of window.reserved_area rectangles
 * @example ```lua
local function update_reserved_areas(self)
    self.reserved_areas = window.get_reserved_areas()
end

function init(self)
    update_reserved_areas(self)
    window.set_listener(function(self, event, data)
        if event == window.WINDOW_EVENT_RESIZED then
            update_reserved_areas(self)
        end
    end)
end
```
 */
export function get_reserved_areas(): unknown;
/**
 * This returns the safe area rectangle (x, y, width, height) and the inset
values relative to the window edges. On platforms without a safe area,
this returns the full window size and zero insets.
 * @returns safe area data
 */
export function get_safe_area(): {
						x: number,
						y: number,
						width: number,
						height: number,
						inset_left: number,
						inset_top: number,
						inset_right: number,
						inset_bottom: number,
						};
/**
 * This returns the current window size (width and height).
 * @returns The window width & The window height
 */
export function get_size(): LuaMultiReturn<[number, number]>;
export namespace reserved_area {
/**
 * Rectangle height in window pixels.
 */
export let height: number;
/**
 * Rectangle width in window pixels.
 */
export let width: number;
/**
 * Left edge in window pixels.
 */
export let x: number;
/**
 * Bottom edge in window pixels.
 */
export let y: number;
}export namespace safe_area {
/**
 * Safe-area height.
 */
export let height: number;
/**
 * Inset from the bottom window edge.
 */
export let inset_bottom: number;
/**
 * Inset from the left window edge.
 */
export let inset_left: number;
/**
 * Inset from the right window edge.
 */
export let inset_right: number;
/**
 * Inset from the top window edge.
 */
export let inset_top: number;
/**
 * Safe-area width.
 */
export let width: number;
/**
 * Safe-area x-coordinate.
 */
export let x: number;
/**
 * Safe-area y-coordinate.
 */
export let y: number;
}/**
 *  🤖 Sets the dimming mode on a mobile device.
The dimming mode specifies whether or not a mobile device should dim the screen after a period without user interaction. The dimming mode will only affect the mobile device while the game is in focus on the device, but not when the game is running in the background.
This function has no effect on platforms that does not support dimming.
 * @param mode The mode for screen dimming
 */
export function set_dim_mode(mode: any): void;
/**
 * Sets a window event listener. Only one window event listener can be set at a time.
 * @param callback A callback which receives info about window events. Pass an empty function or `nil` if you no longer wish to receive callbacks.
 * @example ```lua
function window_callback(self, event, data)
    if event == window.WINDOW_EVENT_FOCUS_LOST then
        print("window.WINDOW_EVENT_FOCUS_LOST")
    elseif event == window.WINDOW_EVENT_FOCUS_GAINED then
        print("window.WINDOW_EVENT_FOCUS_GAINED")
    elseif event == window.WINDOW_EVENT_ICONIFIED then
        print("window.WINDOW_EVENT_ICONIFIED")
    elseif event == window.WINDOW_EVENT_DEICONIFIED then
        print("window.WINDOW_EVENT_DEICONIFIED")
    elseif event == window.WINDOW_EVENT_RESIZED then
        print("Window resized: ", data.width, data.height)
    end
end

function init(self)
    window.set_listener(window_callback)
end
```
 */
export function set_listener(callback: (this: any, event: number, data: { width?: number; height?: number },) => void): void;
/**
 * Set the locking state for current mouse cursor on a PC platform.
This function locks or unlocks the mouse cursor to the center point of the window. While the cursor is locked,
mouse position updates will still be sent to the scripts as usual.
 * @param flag The lock state for the mouse cursor
 */
export function set_mouse_lock(flag: boolean): void;
/**
 * Sets the window position.
 * @param x Horizontal position of window
 * @param y Vertical position of window
 */
export function set_position(x: number, y: number): void;
/**
 * Sets the window size. Works on desktop platforms only.
 * @param width Width of window
 * @param height Height of window
 */
export function set_size(width: number, height: number): void;
/**
 * Sets the window title. Works on desktop platforms.
 * @param title The title, encoded as UTF-8
 */
export function set_title(title: string): void;
}declare namespace window {
/**
 * Pass `undefined` if you no longer wish to receive callbacks.
 * @param callback
 */
export function set_listener(callback: undefined): void;
}

declare namespace zlib {
/**
 * A lua error is raised is on error
 * @param buf buffer to deflate
 * @returns deflated buffer
 * @example ```lua
local data = "This is a string with uncompressed data."
local compressed_data = zlib.deflate(data)
local s = ""
for c in string.gmatch(compressed_data, ".") do
    s = s .. '\\' .. string.byte(c)
end
print(s) --> \120\94\11\201\200\44\86\0\162\68\133\226\146\162 ...
```
 */
export function deflate(buf: string): string;
/**
 * A lua error is raised is on error
 * @param buf buffer to inflate
 * @returns inflated buffer
 * @example ```lua
local data = "\120\94\11\201\200\44\86\0\162\68\133\226\146\162\204\188\116\133\242\204\146\12\133\210\188\228\252\220\130\162\212\226\226\212\20\133\148\196\146\68\61\0\44\67\14\201"
local uncompressed_data = zlib.inflate(data)
print(uncompressed_data) --> This is a string with uncompressed data.
```
 */
export function inflate(buf: string): string;
}

