varying vec3 vWorldPosition;
varying vec3 vWorldNormal;

uniform float uScale;
uniform vec3 uSideColor;
uniform float uThreshold;

void main() {
  // Sample texture from three orthogonal planes
  vec3 pos = vWorldPosition * uScale;
  
  // XY plane (top/bottom)
  vec4 texXY = texture2D(map, pos.xy);
  
  // XZ plane (front/back)
  vec4 texXZ = texture2D(map, pos.xz);
  
  // YZ plane (left/right)
  vec4 texYZ = texture2D(map, pos.yz);
  
  // Calculate blend weights based on normal
  vec3 blend = abs(vWorldNormal);
  blend = normalize(max(blend, 0.00001)); // Avoid division by zero
  float total = blend.x + blend.y + blend.z;
  blend /= total;
  
  // Blend the three samples
  vec4 color = texXY * blend.z + texXZ * blend.y + texYZ * blend.x;
  
  csm_DiffuseColor = color;

  // apply second layer of color on the bottom side
  if(vWorldPosition.y < uThreshold) {
    csm_DiffuseColor = vec4(uSideColor, 1.0);
  }
}