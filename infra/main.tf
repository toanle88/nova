# 1. Create the Resource Group
resource "azurerm_resource_group" "rg" {
  name     = var.resource_group_name
  location = var.resource_group_location
  tags = {
    environment = var.tag_environment
  }
}

# 2. Create the Static Web App
resource "azurerm_static_site" "resume" {
  name                = "resume-static-sites"
  resource_group_name = azurerm_resource_group.rg.name
  location            = azurerm_resource_group.rg.location
  sku_size            = "Free"
  sku_tier            = "Free"
}

# 3. Output the Token (This is the "secret sauce" for your pipeline)
output "static_web_app_api_token" {
  value     = azurerm_static_site.resume.api_key
  sensitive = true # Keeps the token hidden in the logs
}