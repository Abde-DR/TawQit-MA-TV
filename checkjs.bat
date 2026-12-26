@echo off
for %f in (js\*.js sw.js) do (
  echo === %f ===
  node --check "%f"
  if %errorlevel% neq 0 (
    echo ERROR in %f
  )
)