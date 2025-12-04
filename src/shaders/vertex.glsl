varying vec3 vWorldPosition;
varying vec3 vWorldNormal;

void main() {
  vWorldPosition = csm_Position.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  
}
