export let currentRole = "enumerator";

export function setRole(role) {
  currentRole = role;
  document.body.setAttribute("data-role", role);
  document.dispatchEvent(new CustomEvent("roleChanged"));
}
