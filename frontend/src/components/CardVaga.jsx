import Badge from './Badge';

export default function CardVaga({ vaga }) {
  const empresa = String(vaga.empresa || 'Empresa');

  return (
    <div className="bg-surface border border-gray-200 rounded-card p-4 max-w-md">
      <div className="flex justify-between items-start mb-3 gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-navy flex items-center justify-center text-white font-display font-bold text-xs">
            {empresa.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="font-medium text-sm text-gray-900">{empresa}</div>
            <div className="text-xs text-gray-500">{vaga.localizacao || 'Local a combinar'}</div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          {vaga.verificada && (
            <div className="text-[10px] text-green-700 font-medium flex items-center gap-1">
              Verificada
            </div>
          )}
          {vaga.afirmativa && <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.5 rounded">50+</span>}
        </div>
      </div>

      <h3 className="font-display font-bold text-navy text-base mb-2">{vaga.titulo}</h3>

      <div className="flex flex-wrap gap-2 text-xs text-gray-600 mb-3">
        <span>{vaga.modalidade}</span>
        <span>-</span>
        <span>{vaga.tipo}</span>
      </div>

      <div className="flex gap-2 flex-wrap mb-4">
        {(vaga.grupos || []).map(grupo => <Badge key={grupo} group={grupo} />)}
      </div>

      <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
        <div className="font-display font-bold text-navy text-sm">{vaga.salario}</div>
        <button className="bg-navy text-white rounded-lg px-4 py-1.5 text-xs font-medium">Ver vaga</button>
      </div>
    </div>
  );
}


